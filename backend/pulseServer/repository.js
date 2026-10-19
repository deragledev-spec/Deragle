import {connectDatabase} from "../config/database/forJs/mongodb.js";

export async function getCollection(coll_name){
  const db = await connectDatabase("crawler");
  const coll = await db.collection(coll_name);
  return coll;
}

export async function saveReview(payload){
  const db = await connectDatabase("crawler");
  const coll = await db.collection("review");
  
  await coll.insertOne(payload)
}