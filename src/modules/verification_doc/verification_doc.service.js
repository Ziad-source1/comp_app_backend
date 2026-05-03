import db from "../../db/connection.js";

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });

// GET /verification_doc?id=% or /verification_doc?id=1
export const getverification_doc = async (req, res, next) => {
  try {
    const id = req.query.id;
    const rows = id == "%"
      ? await runQuery("SELECT * FROM verification_doc WHERE id LIKE ?", [id])
      : await runQuery("SELECT * FROM verification_doc WHERE id = ?", [id]);
      if (id !== "%" && rows.length === 0) {
      return res.status(404).json({ Status: "Not Found", Message: `Record Id [${id}] not found` });
    }
    res.json(rows);
  } catch (err) { next(err); }
};

// POST /verification_doc
export const createverification_doc = async (req, res, next) => {
  try {
    const { passport_id, seller_id, f_name, l_name, dob } = req.body;
    const result = await runQuery(
      "INSERT INTO verification_doc (passport_id, seller_id, f_name,l_name,dob, created_at) VALUES (?,?,?,?,?,?)",
      [passport_id, seller_id, f_name, l_name, dob, new Date()]
    );
    res.json({ Status: "OK", Message: "Record Added Successfully with Id " + result.insertId });
  } catch (err) { next(err); }
};

// DELETE /verification_doc?id=1
export const deleteverification_doc = async (req, res, next) => {
  try {
    const id = req.query.id;
    await runQuery("DELETE FROM verification_doc WHERE id = ?", [id]);
    res.json({ Status: "OK", Message: "Record Id [" + id + "] deleted Successfully" });
  } catch (err) { next(err); }
};

// PUT /verification_doc?id=1
export const updateverification_doc = async (req, res, next) => {
  try {
    const id = req.query.id;
    const { f_name, l_name} = req.body;
    await runQuery(
      "UPDATE verification_doc SET f_name=?, l_name=? WHERE id=?",
      [f_name, l_name, id]
    );
    res.json({ Status: "OK", Message: "Record Id [" + id + "] is Updated Successfully" });
  } catch (err) { next(err); }
};
// GET /verification_doc/search?keyword=f_name&keyvalue=mohanad&sort=asc
export const searchverification_doc = async (req, res, next) => {
  try {
    const { keyword, keyvalue, sort } = req.query;

    const rows = await runQuery(
      `SELECT * FROM verification_doc WHERE ${keyword} = ? ORDER BY id ${sort}`,
      [keyvalue]
    );
    res.json(rows);
  } catch (err) { 
    res.json({ Status: "Error", Message: err });
  }
};