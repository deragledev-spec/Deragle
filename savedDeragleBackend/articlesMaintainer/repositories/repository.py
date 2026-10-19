"""
Type : repository

aim : provides helper functions for communication between db and worker
"""

from config.database.for_py.mongodb import connect_database
from datetime import datetime, UTC
from pymongo import UpdateOne
from pymongo.errors import BulkWriteError

async def insert_articles(articles, db):
  """
  Inserts or updates all the given articles into the crawler db.
  Matches based on 'article_id'.
  """
  if not articles:
    print("Articles are none", articles)
    return 
  
  # Using a different variable name to avoid shadowing the db parameter
  database = await connect_database(db)
  coll = database["articles"]
  
  operations = []
  
  for article in articles:
    # Set updated_at for every crawl
    article["updated_at"] = datetime.now(UTC)
    
    # Pop created_at if it exists, otherwise generate a new one. 
    # This prevents $set from overwriting the original creation date.
    created_at = article.pop("created_at", datetime.now(UTC))
    
    # Remove _id if it was passed in, to avoid immutable field errors on update
    article.pop("_id", None)
    
    article_id = article.get("article_id")
    if not article_id:
        continue  # Skip if there's no identifier to match against
        
    operations.append(
      UpdateOne(
        filter={"article_id": article_id},
        update={
            "$set": article,
            "$setOnInsert": {"created_at": created_at}
        },
        upsert=True
      )
    )

  if operations:
    try:
      # ordered=False allows the bulk operation to continue even if one item fails
      await coll.bulk_write(operations, ordered=False)
    except BulkWriteError as bwe:
      print(f"Bulk write error occurred: {bwe.details}")
    except Exception as e:
      print(f"An unexpected error occurred during bulk_write: {e}")


async def count_articles(entity_id, db):
    """
    It counts all the articles length by giving entity name
    """
    database = await connect_database(db)
    coll = database["articles"]
    counts = await coll.count_documents({
        "entity_id": entity_id
    })
    return counts
