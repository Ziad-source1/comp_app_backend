import db from "../../db/connection.js";

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });

// GET /orders?id=% or /orders?id=1
export const getorders = async (req, res, next) => {
  try {
    const id = req.query.id;

    const rows = id == "%"
      ? await runQuery(
          "SELECT orders.*, users.username FROM orders LEFT JOIN users ON orders.buyer_id = users.id WHERE orders.id LIKE ?",
          [id]
        )
      : await runQuery(
          "SELECT orders.*, users.username FROM orders LEFT JOIN users ON orders.buyer_id = users.id WHERE orders.id = ?",
          [id]
        );

    if (id !== "%" && rows.length === 0) {
      return res.status(404).json({
        Status: "Not Found",
        Message: `Record Id [${id}] not found`
      });
    }
console.log(rows);
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

// POST /orders
export const createorders = async (req, res, next) => {
  try {
    const { buyer_id, game_id, total_price, order_status,sellers_id } = req.body;
    const result = await runQuery(
      "INSERT INTO orders (buyer_id, game_id, total_price, order_status, sellers_id, created_at) VALUES (?,?,?,?,?,?)",
      [buyer_id, game_id, total_price, order_status, sellers_id, new Date()]
    );
    res.json({ Status: "OK", Message: "Record Added Successfully with Id " + result.insertId });
  } catch (err) { next(err); }
};

// DELETE /orders?id=1
export const deleteorders = async (req, res, next) => {
  try {
    const id = req.query.id;
    await runQuery("DELETE FROM orders WHERE id = ?", [id]);
    res.json({ Status: "OK", Message: "Record Id [" + id + "] deleted Successfully" });
  } catch (err) { next(err); }
};

// PUT /orders?id=1
export const updateorders = async (req, res, next) => {
  try {
    const id = req.query.id;
    const { order_status} = req.body;
    await runQuery(
      "UPDATE orders SET order_status=? WHERE id=?",
      [order_status, id]
    );
    res.json({ Status: "OK", Message: "Record Id [" + id + "] is Updated Successfully" });
  } catch (err) { next(err); }
};
// GET /orders/search?keyword=&keyvalue=&sort=asc
export const searchorders = async (req, res, next) => {
  try {
    const { keyword, keyvalue, sort } = req.query;

    const rows = await runQuery(
      `SELECT orders.*, users.username
       FROM orders
       LEFT JOIN users ON orders.buyer_id = users.id
       WHERE ${keyword} = ?
       ORDER BY orders.id ${sort}`,
      [keyvalue]
    );
console.log(rows);
    res.json(rows);
  } catch (err) { 
    res.json({ Status: "Error", Message: err });
  }
};