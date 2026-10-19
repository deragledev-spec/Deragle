"""

Checker 

responsibilty :
  > monitor entities artciles count
  > if any less then 100 emit event

"""

import asyncio
from crawler.repositories.repository import count_articles
from config.events.event_bus import event_bus

TARGET_POOL_SIZE = 100

async def start_monitoring(entities):
  print("Pool checker starting...")
  while True:
    for entity in entities:
      count = await count_articles(entity)
      if count < TARGET_POOL_SIZE:
        event_bus.emit("need:articles",entity)
    await asyncio.sleep(60)

