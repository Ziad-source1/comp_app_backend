import db from "../../db/connection.js";

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });

// GET /dispute?id=% or /dispute?id=1
export const getdispute = async (req, res, next) => {
  try {
    const id = req.query.id;
    const rows = id == "%"
      ? await runQuery("SELECT * FROM dispute WHERE id LIKE ?", [id])
      : await runQuery("SELECT * FROM dispute WHERE id = ?", [id]);
      if (id !== "%" && rows.length === 0) {
      return res.status(404).json({ Status: "Not Found", Message: `Record Id [${id}] not found` });
    }
    res.json(rows);
  } catch (err) { next(err); }
};

// POST /dispute
export const createdispute = async (req, res, next) => {
  try {
    const { order_id, reason, dispute_status } = req.body;
    const result = await runQuery(
      "INSERT INTO dispute (order_id, reason, dispute_status, created_at) VALUES (?,?,?,?)",
      [order_id, reason, dispute_status, new Date()]
    );
    res.json({ Status: "OK", Message: "Record Added Successfully with Id " + result.insertId });
  } catch (err) { next(err); }
};

// DELETE /dispute?id=1
export const deletedispute = async (req, res, next) => {
  try {
    const id = req.query.id;
    await runQuery("DELETE FROM dispute WHERE id = ?", [id]);
    res.json({ Status: "OK", Message: "Record Id [" + id + "] deleted Successfully" });
  } catch (err) { next(err); }
};

// PUT /dispute?id=1
export const updatedispute = async (req, res, next) => {
  try {
    const id = req.query.id;
    const { dispute_status, reason } = req.body;
    await runQuery(
      "UPDATE dispute SET dispute_status=?, reason=? WHERE id=?",
      [dispute_status, reason, id]
    );
    res.json({ Status: "OK", Message: "Record Id [" + id + "] is Updated Successfully" });
  } catch (err) { next(err); }
};
// GET /dispute/search?keyword=comment&keyvalue=Great&sort=asc
export const searchdispute = async (req, res, next) => {
  try {
    const { keyword, keyvalue, sort } = req.query;

    const rows = await runQuery(
      `SELECT * FROM dispute WHERE ${keyword} = ? ORDER BY id ${sort}`,
      [keyvalue]
    );
    res.json(rows);
  } catch (err) { 
    res.json({ Status: "Error", Message: err });
  }
};