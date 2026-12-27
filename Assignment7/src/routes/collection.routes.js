const { Router } = require("express");

const {
  createBooksCollection,
  createAuthorsCollection,
  createLogsCollection,
  createBooksIndex,
  insertOneBook,
  insertManyBooks,
  insertLog,
  updateBookYear,
  findBookByTitle,
findBooksByYear,
findBooksByGenre,
skipLimitBooks,
findIntegerYearBooks,
excludeGenres,
deleteBooksBeforeYear,
aggregateBooks1,
aggregateBooks2,
aggregateBooks3,
aggregateBooks4,
} = require("../controllers/collection.controller");

const router = Router();


router.post("/collection/books", createBooksCollection);
router.post("/collection/authors", createAuthorsCollection);
router.post("/collection/logs/capped", createLogsCollection);


router.post("/collection/books/index", createBooksIndex);
router.post("/books", insertOneBook);
router.post("/books/batch", insertManyBooks);
router.post("/logs", insertLog);
router.patch("/books/:title", updateBookYear);
router.get("/books/skip-limit", skipLimitBooks);
router.get("/books/year-integer", findIntegerYearBooks);
router.get("/books/exclude-genres", excludeGenres);
router.delete("/books/before-year", deleteBooksBeforeYear);
router.get("/books/aggregate1", aggregateBooks1);
router.get("/books/aggregate2", aggregateBooks2);
router.get("/books/aggregate3", aggregateBooks3);
router.get("/books/aggregate4", aggregateBooks4);


module.exports = router;


router.get("/books/title", findBookByTitle);
router.get("/books/year", findBooksByYear);
router.get("/books/genre", findBooksByGenre);