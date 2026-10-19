"""
Type : repository

aim : provides helper functions for  communication between db and worker

"""

from config.database.for_py.mongodb import connect_database
from datetime import datetime, UTC

async def insert_articles(entity, articles):
    db = await connect_database()
    coll = db[entity]
    for article in articles:
        article["created_at"] = datetime.now(UTC)
        article["updated_at"] = datetime.now(UTC)
    result = await coll.insert_many(articles)

async def count_articles(entity):
  db = await connect_database()
  coll = db[entity]
  counts = await coll.count_documents({})
  return counts