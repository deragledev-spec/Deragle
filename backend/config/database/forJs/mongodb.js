import {MongoClient} from "mongodb";
import dotenv from "dotenv"
import {PATH} from "../../paths/path.js";

console.log("Env path - ",PATH.env);

dotenv.config({
  path:PATH.env
});

console.log(process.env.MONGODB_URI);

let client = null;
let database = null;

export async function connectDatabase(){
  if (database){
    return database;
  }
  try{
    client = new MongoClient(process.env.MONGODB_URI);
    await client.connect();
    database = client.db(process.env.CRAWLER_DATABASE_NAME || "crawler")
    console.log("MongoDb db connected");
    if (!database) {
      throw new Error(
        "Database has not been initialized."
      );
    }
    return database;
  } catch(err){
    console.error("❌ MongoDB Connection Failed");
    console.log(err);
  }
}

export async function disconnectDatabase() {
  if (client) {
    await client.close();
    console.log("MongoDB Disconnected");
  }
}