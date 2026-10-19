import os
from motor.motor_asyncio import AsyncIOMotorClient
from dotenv import load_dotenv
from config.paths.path import ENV_PATH

#for custom path (dotenv_path=...)
load_dotenv(dotenv_path=ENV_PATH) 

client = None
database = None
database_name = None

async def create_article_indexes(db):
  coll = db["articles"]
  await coll.create_index([
    ("entity_id",1),
    ("pub_date",-1)
    ])
  await coll.create_index(
    [("article_id")],
    unique=True
    )

async def connect_database(db_name):
  global client, database, database_name
  if database is not None and database_name == db_name:
    return database
  try:
    client = AsyncIOMotorClient(os.getenv("MONGODB_URI"))
    print("Db name:",db_name)
    database = client[db_name]
    database_name = db_name
    print("MongoDb db connected successfully!")
    await create_article_indexes(database)
    return database
  except Exception as err:
    print("MongoDB Connection Failed")
    raise RuntimeError(f"Error : {err}")
    
  
async def disconnect_database():
  global client, database, database_name
  if client:
    client.close()
    print("Mongodb disconnected successfully")
    client = None
    database = None
    database_name = None