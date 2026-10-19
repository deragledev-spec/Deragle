print("Booting...")

import asyncio
from crawler.config.entities import entities
import crawler.state_manager
import crawler.workers.metadata_worker
from crawler.workers.pool_checker import start_monitoring
from crawler.manager import start_manager

async def main():
  await asyncio.gather(
    start_monitoring(entities),
    start_manager()
  )

asyncio.run(main())    