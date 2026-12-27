
const { connectDB } = require("../config/db");

async function createBooksCollection(req, res, next) {
  try {
    const db = await connectDB();

    await db.createCollection("books", {
      validator: {
        $jsonSchema: {
          bsonType: "object",
          required: ["title"],
          properties: {
            title: {
              bsonType: "string",
              minLength: 1,
              pattern: "\\S"
            }
          }
        }
      }
    });

    return res.status(201).json({ ok: 1 });

  } catch (err) {
    return next(err);
  }
}

module.exports = { createBooksCollection };
async function createAuthorsCollection(req, res, next) {
  try {
    const db = await connectDB();
    const result = await db.collection("authors").insertOne({
      name: req.body.name,
      nationality: req.body.nationality
    });

    return res.status(201).json(result);
  } catch (err) {
    return next(err);
  }
}

module.exports.createAuthorsCollection = createAuthorsCollection;

async function createLogsCollection(req, res, next) {
  try {
    const db = await connectDB();

    await db.createCollection("logs", {
      capped: true,
      size: 1048576
    });

    return res.status(201).json({ ok: 1 });
  } catch (err) {
    return next(err);
  }
}

module.exports.createLogsCollection = createLogsCollection;
async function createBooksIndex(req, res, next) {
  try {
    const db = await connectDB();
    const result = await db.collection("books").createIndex({ title: 1 });
    return res.status(200).send(result);
  } catch (err) {
    next(err);
  }
}


async function insertOneBook(req, res, next) {
  try {
    const db = await connectDB();
    const result = await db.collection("books").insertOne(req.body);
    return res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}

async function insertManyBooks(req, res, next) {
  try {
    const db = await connectDB();
    const result = await db.collection("books").insertMany(req.body);
    return res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}


async function insertLog(req, res, next) {
  try {
    const db = await connectDB();
    const result = await db.collection("logs").insertOne(req.body);
    return res.status(201).json(result);
  } catch (err) {
    next(err);
  }
}


async function updateBookYear(req, res, next) {
  try {
    const db = await connectDB();

    const result = await db.collection("books").updateOne(
      { title: req.params.title },
      { $set: { year: 2022 } }
    );

    return res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

module.exports.createBooksIndex = createBooksIndex;
module.exports.insertOneBook = insertOneBook;
module.exports.insertManyBooks = insertManyBooks;
module.exports.insertLog = insertLog;
module.exports.updateBookYear = updateBookYear;


async function findBookByTitle(req, res, next) {
  try {
    const db = await connectDB();

    const book = await db.collection("books").findOne({
      title: req.query.title
    });

    return res.status(200).json(book);

  } catch (err) {
    next(err);
  }
}


async function findBooksByYear(req, res, next) {
  try {
    const db = await connectDB();

    const from = Number(req.query.from);
    const to = Number(req.query.to);

    const books = await db.collection("books").find({
      year: { $gte: from, $lte: to }
    }).toArray();

    return res.status(200).json(books);

  } catch (err) {
    next(err);
  }
}


async function findBooksByGenre(req, res, next) {
  try {
    const db = await connectDB();

    const books = await db.collection("books").find({
      genres: req.query.genre
    }).toArray();

    return res.status(200).json(books);

  } catch (err) {
    next(err);
  }
}

module.exports.findBookByTitle = findBookByTitle;
module.exports.findBooksByYear = findBooksByYear;
module.exports.findBooksByGenre = findBooksByGenre;


async function skipLimitBooks(req, res, next) {
  try {
    const db = await connectDB();

    const books = await db.collection("books")
      .find({})
      .sort({ year: -1 })
      .skip(2)
      .limit(3)
      .toArray();

    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
}


async function findIntegerYearBooks(req, res, next) {
  try {
    const db = await connectDB();

    const books = await db.collection("books")
      .find({ year: { $type: "int" } })
      .toArray();

    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
}


async function excludeGenres(req, res, next) {
  try {
    const db = await connectDB();

    const books = await db.collection("books")
      .find({
        genres: { $nin: ["Horror", "Science Fiction"] }
      })
      .toArray();

    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
}


async function deleteBooksBeforeYear(req, res, next) {
  try {
    const db = await connectDB();

    const year = Number(req.query.year);

    const result = await db.collection("books").deleteMany({
      year: { $lt: year }
    });

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}


async function aggregateBooks1(req, res, next) {
  try {
    const db = await connectDB();

    const books = await db.collection("books").aggregate([
      { $match: { year: { $gt: 2000 } } },
      { $sort: { year: -1 } }
    ]).toArray();

    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
}


async function aggregateBooks2(req, res, next) {
  try {
    const db = await connectDB();

    const books = await db.collection("books").aggregate([
      { $match: { year: { $gt: 2000 } } },
      {
        $project: {
          _id: 0,
          title: 1,
          author: 1,
          year: 1
        }
      }
    ]).toArray();

    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
}

async function aggregateBooks3(req, res, next) {
  try {
    const db = await connectDB();

    const books = await db.collection("books").aggregate([
      { $unwind: "$genres" },
      {
        $project: {
          _id: 0,
          title: 1,
          genres: 1
        }
      }
    ]).toArray();

    res.status(200).json(books);
  } catch (err) {
    next(err);
  }
}

async function aggregateBooks4(req, res, next) {
  try {
    const db = await connectDB();

    const result = await db.collection("logs").aggregate([
      {
        $lookup: {
          from: "books",
          localField: "book_id",
          foreignField: "_id",
          as: "book_details"
        }
      },
      {
        $project: {
          _id: 0,
          action: 1,
          book_details: 1
        }
      }
    ]).toArray();

    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
}

module.exports.skipLimitBooks = skipLimitBooks;
module.exports.findIntegerYearBooks = findIntegerYearBooks;
module.exports.excludeGenres = excludeGenres;
module.exports.deleteBooksBeforeYear = deleteBooksBeforeYear;
module.exports.aggregateBooks1 = aggregateBooks1;
module.exports.aggregateBooks2 = aggregateBooks2;
module.exports.aggregateBooks3 = aggregateBooks3;
module.exports.aggregateBooks4 = aggregateBooks4;
