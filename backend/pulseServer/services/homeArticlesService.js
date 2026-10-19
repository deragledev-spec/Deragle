import { getCollection } from "../repository.js";
import { ObjectId } from "mongodb";

const PAGE_SIZE = 20;

// Get initial general articles
export async function getGeneralArticles() {
  console.log("get general articles func root hit");

  try {
    const coll = await getCollection("articles");

    const articles = await coll
      .find({
        entity_id: "general",
        article_img: {
          $exists: true,
          $nin: ["None", null, "", " "]
        }
      })
      .sort({
        pub_date: -1,
        updated_at: -1,
        _id: -1
      })
      .limit(PAGE_SIZE)
      .toArray();

    if (articles.length === 0) {
      return {
        articles: null,
        start_cursor: null,
        last_cursor: null
      };
    }

    const start_cursor = {
      updated_at: articles[0].updated_at,
      _id: articles[0]._id
    };

    const last_cursor = {
      updated_at: articles[articles.length - 1].updated_at,
      _id: articles[articles.length - 1]._id
    };

    return {
      articles,
      start_cursor,
      last_cursor
    };

  } catch (err) {
    console.error(
      "Error occurred while getting general articles:",
      err
    );

    throw err;
  }
}


// Get more general articles
export async function getMoreGeneralArticles(
  startCursor,
  lastCursor
) {
  console.log("get more general articles func root hit");

  try {
    const coll = await getCollection("articles");

    // Validate cursors
    if (!startCursor || !lastCursor) {
      throw new Error("Invalid pagination cursors");
    }

    if (
      !ObjectId.isValid(startCursor._id) ||
      !ObjectId.isValid(lastCursor._id)
    ) {
      throw new Error("Invalid cursor ObjectId");
    }

    const startObjectId = new ObjectId(startCursor._id);
    const startUpdatedAt = new Date(startCursor.updated_at);

    const lastObjectId = new ObjectId(lastCursor._id);
    const lastUpdatedAt = new Date(lastCursor.updated_at);

    if (
      Number.isNaN(startUpdatedAt.getTime()) ||
      Number.isNaN(lastUpdatedAt.getTime())
    ) {
      throw new Error("Invalid cursor updated_at date");
    }

    /*
      New articles:
      Articles newer than startCursor.
    */
    const newArticles = await coll
      .find({
        entity_id: "general",
        article_img: {
          $exists: true,
          $nin: ["None", null, "", " "]
        },
        $or: [
          {
            updated_at: {
              $gt: startUpdatedAt
            }
          },
          {
            updated_at: startUpdatedAt,
            _id: {
              $gt: startObjectId
            }
          }
        ]
      })
      .sort({
        pub_date: -1,
        updated_at: -1,
        _id: -1
      })
      .limit(PAGE_SIZE)
      .toArray();

    console.log("NEW ARTICLES:", newArticles.length);

    // If enough new articles are available
    if (newArticles.length >= PAGE_SIZE) {
      return newArticlesWorker(newArticles, lastCursor);
    }

    const remaining = PAGE_SIZE - newArticles.length;

    /*
      Older articles:
      Articles older than lastCursor.
    */
    const oldArticles = await coll
      .find({
        entity_id: "general",
        article_img: {
          $exists: true,
          $nin: ["None", null, "", " "]
        },
        $or: [
          {
            updated_at: {
              $lt: lastUpdatedAt
            }
          },
          {
            updated_at: lastUpdatedAt,
            _id: {
              $lt: lastObjectId
            }
          }
        ]
      })
      .sort({
        pub_date: -1,
        updated_at: -1,
        _id: -1
      })
      .limit(remaining)
      .toArray();

    console.log("OLD ARTICLES:", oldArticles.length);

    // No new articles: return older articles only
    if (newArticles.length === 0) {
      return oldArticlesWorker(oldArticles, startCursor);
    }

    // Combine new and older articles
    return mixedArticlesWorker(newArticles, oldArticles);

  } catch (err) {
    console.error(
      "Error occurred while getting more general articles:",
      err
    );

    throw err;
  }
}


// Worker: Only new articles
function newArticlesWorker(newArticles, lastCursor) {
  if (newArticles.length === 0) {
    return {
      articles: null,
      start_cursor: null,
      last_cursor: lastCursor
    };
  }

  const articles = newArticles;

  const start_cursor = {
    updated_at: articles[0].updated_at,
    _id: articles[0]._id
  };

  return {
    articles,
    start_cursor,
    last_cursor: lastCursor
  };
}


// Worker: Only older articles
function oldArticlesWorker(oldArticles, startCursor) {
  if (oldArticles.length === 0) {
    return {
      articles: null,
      start_cursor: startCursor,
      last_cursor: null
    };
  }

  const articles = oldArticles;

  const last_cursor = {
    updated_at: articles[articles.length - 1].updated_at,
    _id: articles[articles.length - 1]._id
  };

  return {
    articles,
    start_cursor: startCursor,
    last_cursor
  };
}


// Worker: New + older articles
function mixedArticlesWorker(newArticles, oldArticles) {
  const articles = [
    ...newArticles,
    ...oldArticles
  ];

  if (articles.length === 0) {
    return {
      articles: null,
      start_cursor: null,
      last_cursor: null
    };
  }

  const start_cursor = {
    updated_at: articles[0].updated_at,
    _id: articles[0]._id
  };

  const last_cursor = {
    updated_at: articles[articles.length - 1].updated_at,
    _id: articles[articles.length - 1]._id
  };

  return {
    articles,
    start_cursor,
    last_cursor
  };
}