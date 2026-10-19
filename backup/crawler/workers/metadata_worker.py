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
      "entity" : entity,
      "title": article["title"],
      "pubDate": article["pubDate"],
      "source_name": article.get("source",{}).get("#text"),
      "source_url": article.get("source",{}).get("@url"),
      "guid": article.get("guid",{}).get("#text"),
      "created_at": None,
      "updated_at": None
    })
  return cleaned_articles


async def process_metadata(entity,articles):
  cleaned = extract_fields(entity,articles)
  print(cleaned[0])
  cleaned = add_article_ids(cleaned)
  return cleaned
  

#fetching part
async def fetch_rss(entity):
  """This function only fecth rss by the keyword entity[value]
    and save data into db
  """
  print(f"fetching {entity} entity")
  url = f"https://news.google.com/rss/search?q={quote(entity)}&hl=en-IN&gl=IN&ceid=IN:en"
  async with httpx.AsyncClient() as client:
    response = await client.get(url)
    if response.status_code != 200:
      return
  xml_string = response.text
  articles = parse_xml(xml_string)
  print("fetching completed, preparing for meta_data extraction...")
  cleaned = await process_metadata(entity,articles)
  print(f"Extraction done for {len(cleaned)} articles, now saving...")
  await insert_articles(entity,cleaned)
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