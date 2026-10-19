"""
Pool Checker

Responsibilities:
  > Periodically monitor article count for every entity.
  > Detect entities whose article pool is below TARGET_POOL_SIZE.
  > Emit an event requesting more articles.
  > Avoid repeatedly requesting the same entity while its fetch job is already pending/processing.
"""

import asyncio
from crawler.repositories.repository import count_articles
from config.events.event_bus import event_bus

TARGET_POOL_SIZE = 150

async def start_monitoring(entities):
  print("Pool checker starting...")
  while True:
    for entity in entities:
      try:
        count = await count_art"""
Pool Checker

Responsibilities:
  > Periodically monitor article count for every entity.
  > Detect entities whose article pool is below TARGET_POOL_SIZE.
  > Emit an event requesting more articles.
  > Avoid repeatedly requesting the same entity while its fetch job is already pending/processing.
"""

import asyncio
from crawler.repositories.repository import count_articles
from config.events.event_bus import event_bus

TARGET_POOL_SIZE = 500

async def start_monitoring(entities):
  print("Pool checker starting...")
  while True:
    for entity in entities:
      try:
        count = await count_articles(entity["id"],"crawler")
      except Exception as err:
        print(f"Error occured while couting articles length of {entity['id']} entity")
      if count < TARGET_POOL_SIZE:
        event_bus.emit("need:articles",entity)
    await asyncio.sleep(60)
      except Exception as err:
        print(f"Error occured while couting articles length of {entity['id']} entity")
      if count < TARGET_POOL_SIZE:
        event_bus.emit("need:articles",entity)
    await asyncio.sleep(60)