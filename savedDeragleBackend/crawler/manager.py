"""

Manager 

Responsibility : 
  maintain all the entities pool up to 100 articles (latest)
  Entities : [list],
  
How : 
  uses events and buses- {
    
  }

"""

import asyncio
from config.events.event_bus import event_bus
from collections import deque
from crawler.state_manager import states


#initalize queue
queue = deque()
pending_entities = set()

def add_into_queue(entity):
  if entity["id"] in pending_entities:
    return  
  print(f"Received {entity["id"]} entity from poolchecker")
  queue.append(entity)
  pending_entities.add(entity["id"])


async def resolve_queue():  
  while queue:
    if states["metadata_worker_busy"]:
      await asyncio.sleep(0.05)
      continue
    entity = queue.popleft()
    event_bus.emit("add:busy","metadata_worker_busy")
    pending_entities.discard(entity["id"])
    event_bus.emit("fetch:rss",entity)


async def start_manager():
  print("Manager starting...")
  while True:
    if queue :
      print("queue found")
      await resolve_queue()
      await asyncio.sleep(5)
    await asyncio.sleep(1)

event_bus.on("need:articles",add_into_queue)
