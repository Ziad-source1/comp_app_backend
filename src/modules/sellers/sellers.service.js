import db from "../../db/connection.js";

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });

// GET /sellers?id=% or /sellers?id=1
export const getSellers = async (req, res, next) => {
  try {
    const id = req.query.id;
    const rows = id == "%"
      ? await runQuery("SELECT * FROM sellers WHERE id LIKE ?", [id])
      : await runQuery("SELECT * FROM sellers WHERE id = ?", [id]);
       if (id !== "%" && rows.length === 0) {
      return res.status(404).json({ Status: "Not Found", Message: `Record Id [${id}] not found` });
    }
    res.json(rows);
  } catch (err) { next(err); }
};

// POST /sellers
export const createSellers = async (req, res, next) => {
  try {
    const { id, username, password, email, verification_status, created_at } = req.body;
    const result = await runQuery(
      "INSERT INTO sellers (id, username, password, email, verification_status, created_at) VALUES (?,?,?,?,?,?)",
      [id, username, password, email, verification_status, new Date()]
    );
    res.json({ Status: "OK", Message: "Record Added Successfully with Id " + result.insertId });
  } catch (err) { next(err); }
};

// DELETE /sellers?id=1
export const deleteSellers = async (req, res, next) => {
  try {
    const id = req.query.id;
    await runQuery("DELETE FROM sellers WHERE id = ?", [id]);
    res.json({ Status: "OK", Message: "Record Id [" + id + "] deleted Successfully" });
  } catch (err) { next(err); }
};

// PUT /sellers?id=1
export const updateSellers = async (req, res, next) => {
  try {
    const id = req.query.id;
    const {verification_status } = req.body;
    await runQuery(
      "UPDATE sellers SET verification_status=? WHERE id=?",
      [verification_status, id]
    );
    res.json({ Status: "OK", Message: "Record Id [" + id + "] is Updated Successfully" });
  } catch (err) { next(err); }
};
// GET /sellers/search?keyword=username&keyvalue=Ahmed&sort=asc
export const searchSellers = async (req, res, next) => {
  try {
    const { keyword, keyvalue, sort } = req.query;

    const rows = await runQuery(
      `SELECT * FROM sellers WHERE ${keyword} = ? ORDER BY id ${sort}`,
      [keyvalue]
    );
    res.json(rows);
  } catch (err) { 
    res.json({ Status: "Error", Message: err });
  }
};