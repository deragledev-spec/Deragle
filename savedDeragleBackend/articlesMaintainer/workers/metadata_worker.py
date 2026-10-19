"""
metadata worker

Responsibilities:
  - Fetch RSS feed from Google News
  - Parse XML response
  - send response to insertRssItems func() 
  - cleaning raw rss data,

"""
import xmltodict
import httpx
import asyncio
import hashlib
import random

from urllib.parse import quote
from crawler.repositories.repository import insert_articles
from config.events.event_bus import event_bus

# extraction part
def generate_article_id(guid:str):
  hash_value = hashlib.md5(guid.encode("utf-8")).hexdigest()
  return f"drg_{hash_value[:12]}"
  
def add_article_ids(articles):
  for article in articles:
    article_id = generate_article_id(article['guid'])
    article["article_id"] = article_id
  return articles
  
def extract_fields(entity,articles):
  cleaned_articles = []
  for article in articles:
    cleaned_articles.append({
      "entity_id" : entity["id"],
      "entity_name": entity["name"],
      "title": article["title"],
      "pub_date": article["pubDate"],
      "source_name": article.get("source",{}).get("#text"),
      "source_url": article.get("source",{}).get("@url"),
      "guid": article.get("guid",{}).get("#text"),
      "article_url": None,
      "article_img": None,
      "description": None,
      "updated_at": None
    })
  return cleaned_articles


async def process_metadata(entity,articles):
  cleaned = extract_fields(entity,articles)
  cleaned = add_article_ids(cleaned)
  return cleaned

def build_query(entity):
  query = random.choice(entity["search_queries"])
  url = f"https://news.google.com/rss/search?q={quote(query)}&hl=en-IN&gl=IN&ceid=IN:en"
  return url

#fetching part
async def fetch_rss(entity):
  """This function only fecth rss by the keyword entity[value]
    and save data into db
  """
  print(f"fetching {entity["name"]} entity")
  url = build_query(entity)
  async with httpx.AsyncClient() as client:
    try:
      response = await client.get(url)
    except httpx.ConnectTimeout:
      print(f"Connection timeout: {url}")
      return None
    except httpx.RequestError as err:
      print(f"RSS request failed: {err}")
      return None
    if response.status_code != 200:
      return
  xml_string = response.text
  articles = parse_xml(xml_string)
  if len(articles) < 1:
    print(f"Articles not found for {entity} entity")
    event_bus.emit("remove:busy","metadata_worker_busy")
    return
  elif len(articles) > 1:
    print("fetching completed, preparing for meta_data extraction...")
    cleaned = await process_metadata(entity,articles)
    print(f"Extraction done for {len(cleaned)} {entity["id"]} articles, now saving...")
    try:
      await insert_articles(cleaned,"crawler")
    except Exception as err:
      print(f"Error occured while inserting articles into db - Error : {err}")
    event_bus.emit("remove:busy","metadata_worker_busy")


def parse_xml(xml_string):
  """It parse xml string given by the gnews rss and fetched by fetch_rss func()"""
  json_obj = xmltodict.parse(xml_string)
  articles = json_obj.get("rss",{}).get("channel",{}).get("item")
  if not articles:
    return []
  return articles if isinstance(articles,list) else [articles]

#event for listeneing assigned work
event_bus.on("fetch:rss",fetch_rss)

print("meta_data worker starting...")