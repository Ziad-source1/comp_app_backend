import db from "../../db/connection.js";

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });


export const getallgames = async (req, res, next) => {
    try {
      const rows = await runQuery("SELECT * FROM game");
      res.json(rows);
    } 
    catch (err) { next(err); }};
// GET /game?id=% or /game?id=1
export const getgame = async (req, res, next) => {
  try {
    const id = req.query.id;
    const rows = id == "%"
      ? await runQuery("SELECT * FROM game WHERE id LIKE ?", [id])
      : await runQuery("SELECT * FROM game WHERE id = ?", [id]);
      if (id !== "%" && rows.length === 0) {
      return res.status(404).json({ Status: "Not Found", Message: `Record Id [${id}] not found` });
    }
    res.json(rows);
  } catch (err) { next(err); }
};

// POST /game
export const creategame = async (req, res, next) => {
  try {
    const {name, title, description, category, price, stock_quantity, seller_id } = req.body;
    const result = await runQuery(
      "INSERT INTO game (name, title, description, category, price, stock_quantity, seller_id, created_at) VALUES (?,?,?,?,?,?,?,?)",
      [name, title, description, category, price, stock_quantity, seller_id, new Date()]
    );
    res.json({ Status: "OK", Message: "Record Added Successfully with Id " + result.insertId });
  } catch (err) { next(err); }
};

// DELETE /game?id=1
export const deletegame = async (req, res, next) => {
  try {
    const id = req.query.id;
    await runQuery("DELETE FROM game WHERE id = ?", [id]);
    res.json({ Status: "OK", Message: "Record Id [" + id + "] deleted Successfully" });
  } catch (err) { next(err); }
};

// PUT /game?id=1
export const updategame = async (req, res, next) => {
  try {
    const id = req.query.id;
    const { description, price, stock_quantity } = req.body;
    await runQuery(
      "UPDATE game SET description=?, price=?, stock_quantity=? WHERE id=?",
      [description, price, stock_quantity, id]
    );
    res.json({ Status: "OK", Message: "Record Id [" + id + "] is Updated Successfully" });
  } catch (err) { next(err); }
};
// GET /game/search?keyword=name&keyvalue=minecraft&sort=asc
export const searchgame = async (req, res, next) => {
  try {
    const { keyword, keyvalue, sort } = req.query;

    const rows = await runQuery(
      `SELECT * FROM game WHERE ${keyword} = ? ORDER BY id ${sort}`,
      [keyvalue]
    );
    res.json(rows);
  } catch (err) { 
    res.json({ Status: "Error", Message: err });
  }
};