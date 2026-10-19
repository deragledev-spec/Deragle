"""

Type : bootstrap

Work : it only initilizes workers and managers + get entities data from entities collection 

"""

print("Booting...")

import asyncio
import crawler.state_manager
import crawler.workers.metadata_worker
from crawler.workers.pool_checker import start_monitoring
from crawler.manager import start_manager

#db connection configurations
from config.database.for_py.mongodb import (connect_database,disconnect_database)

# collects data from the crawler db entities collection
async def get_entities():
  db = await connect_database("crawler")
  coll = db["entities"]
  entities = await (coll.find({})).to_list(length=None)
  return entities

async def main():
  entities = await get_entities()
  await asyncio.gather(
    start_monitoring(entities),
    start_manager()
  )

asyncio.run(main())    