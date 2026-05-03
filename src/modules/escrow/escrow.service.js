import db from "../../db/connection.js";

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });

// GET /escrow?id=% or /escrow?id=1
export const getescrow = async (req, res, next) => {
  try {
    const id = req.query.id;
    const rows = id == "%"
      ? await runQuery("SELECT * FROM escrow WHERE id LIKE ?", [id])
      : await runQuery("SELECT * FROM escrow WHERE id = ?", [id]);
      if (id !== "%" && rows.length === 0) {
      return res.status(404).json({ Status: "Not Found", Message: `Record Id [${id}] not found` });
    }
    res.json(rows);
  } catch (err) { next(err); }
};

// POST /escrow
export const createescrow = async (req, res, next) => {
  try {
    const { order_id, amount, escrow_status } = req.body;

    // Auto-set release_date only when status is "Released"
    const release_date = escrow_status === "Released" ? new Date() : null;

    const result = await runQuery(
      "INSERT INTO escrow (order_id, amount, escrow_status, release_date) VALUES (?,?,?,?)",
      [order_id, amount, escrow_status, release_date]
    );
    res.json({ Status: "OK", Message: "Record Added Successfully with Id " + result.insertId });
  } catch (err) { next(err); }
};

// DELETE /escrow?id=1
export const deleteescrow = async (req, res, next) => {
  try {
    const id = req.query.id;
    await runQuery("DELETE FROM escrow WHERE id = ?", [id]);
    res.json({ Status: "OK", Message: "Record Id [" + id + "] deleted Successfully" });
  } catch (err) { next(err); }
};

// PUT /escrow?id=1
export const updateescrow = async (req, res, next) => {
  try {
    const id = req.query.id;
    const { escrow_status } = req.body;

    // Auto-set release_date only when status is "Released", clear it otherwise
    const release_date = escrow_status === "Released" ? new Date() : null;

    await runQuery(
      "UPDATE escrow SET escrow_status=?, release_date=? WHERE id=?",
      [escrow_status, release_date, id]
    );
    res.json({ Status: "OK", Message: "Record Id [" + id + "] is Updated Successfully" });
  } catch (err) { next(err); }
};
// GET /escrow/search?keyword=id&keyvalue=1&sort=asc
export const searchescrow = async (req, res, next) => {
  try {
    const { keyword, keyvalue, sort } = req.query;

    const rows = await runQuery(
      `SELECT * FROM escrow WHERE ${keyword} = ? ORDER BY id ${sort}`,
      [keyvalue]
    );
    res.json(rows);
  } catch (err) { 
    res.json({ Status: "Error", Message: err });
  }
};