import db from "../../db/connection.js";

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });

// GET /users  OR  /users?id=1  OR  /users?id=%
export const getUsers = async (req, res, next) => {
  try {
    const id = req.query.id;

    if (!id) {
      const rows = await runQuery("SELECT * FROM users");
      return res.json(rows);
    }

    if (id === "%") {
      const rows = await runQuery("SELECT * FROM users WHERE id LIKE ?", [id]);
      return res.json(rows);
    }

    const rows = await runQuery("SELECT * FROM users WHERE id = ?", [id]);
    if (rows.length === 0) {
      return res.status(404).json({ Status: "Not Found", Message: `Record Id [${id}] not found` });
    }
    return res.json(rows);

  } catch (err) { next(err); }
};

// POST /users
export const createUser = async (req, res, next) => {
  try {
    const { id, username, password, email, role } = req.body;
    const result = await runQuery(
      "INSERT INTO users (id, username, password, email, role) VALUES (?,?,?,?,?)",
      [id, username, password, email, role]
    );
    res.json({ Status: "OK", Message: "Record Added Successfully with Id " + result.insertId });
  } catch (err) { next(err); }
};

// DELETE /users?id=1
export const deleteUser = async (req, res, next) => {
  try {
    const id = req.query.id;
    await runQuery("DELETE FROM users WHERE id = ?", [id]);
    res.json({ Status: "OK", Message: "Record Id [" + id + "] deleted Successfully" });
  } catch (err) { next(err); }
};

// PUT /users?id=1
export const updateUser = async (req, res, next) => {
  try {
    const id = req.query.id;
    const { username, password, email } = req.body;
    await runQuery(
      "UPDATE users SET username=?, password=?, email=? WHERE id=?",
      [username, password, email, id]
    );
    res.json({ Status: "OK", Message: "Record Id [" + id + "] is Updated Successfully" });
  } catch (err) { next(err); }
};
// GET /users/search?keyword=username&keyvalue=Ahmed&sort=asc
export const searchUsers = async (req, res, next) => {
  try {
    const { keyword, keyvalue, sort } = req.query;

    const rows = await runQuery(
      `SELECT * FROM users WHERE ${keyword} = ? ORDER BY id ${sort}`,
      [keyvalue]
    );
    res.json(rows);
  } catch (err) { 
    res.json({ Status: "Error", Message: err });
  }
};