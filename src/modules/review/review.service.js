import db from "../../db/connection.js";

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });

// GET /review?id=% or /review?id=1
export const getReviews = async (req, res, next) => {
  try {
    const id = req.query.id;
    const rows = id == "%"
      ? await runQuery("SELECT * FROM review WHERE game_id LIKE ?", [id])
      : await runQuery("SELECT * FROM review WHERE game_id = ?", [id]);
    //   if (id !== "%" && rows.length === 0) {
    //   return res.status(404).json({ Status: "Not Found", Message: `Record Id [${id}] not found` });
    // }
    res.json(rows);
  } catch (err) { next(err); }
};

// POST /reviews
export const createReview = async (req, res, next) => {
  try {
    const { order_id, rating, comment, game_id } = req.body;
    const result = await runQuery(
      "INSERT INTO review (order_id, rating, comment, game_id, created_at) VALUES (?,?,?,?,?)",
      [order_id, rating, comment, game_id, new Date()]
    );
    res.json({ Status: "OK", Message: "Record Added Successfully with Id " + result.insertId });
  } catch (err) { next(err); }
};

// DELETE /reviews?id=1
export const deleteReview = async (req, res, next) => {
  try {
    const id = req.query.id;
    await runQuery("DELETE FROM review WHERE game_id = ?", [id]);
    res.json({ Status: "OK", Message: "Record Id [" + id + "] deleted Successfully" });
  } catch (err) { next(err); }
};

// PUT /reviews?id=1
export const updateReview = async (req, res, next) => {
  try {
    const id = req.query.id;
    const { rating, comment} = req.body;
    await runQuery(
      "UPDATE review SET rating=?, comment=? WHERE id=?",
      [rating, comment, id]
    );
    res.json({ Status: "OK", Message: "Record Id [" + id + "] is Updated Successfully" });
  } catch (err) { next(err); }
};
// GET /reviews/search?keyword=comment&keyvalue=Great&sort=asc
export const searchReviews = async (req, res, next) => {
  try {
    const { keyword, keyvalue, sort } = req.query;

    const rows = await runQuery(
      `SELECT * FROM review WHERE ${keyword} = ? ORDER BY id ${sort}`,
      [keyvalue]
    );
    res.json(rows);
  } catch (err) { 
    res.json({ Status: "Error", Message: err });
  }
};