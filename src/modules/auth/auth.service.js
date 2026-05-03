
import db from "../../db/connection.js"; 

const normalizeEmail = (email) => String(email || "").trim().toLowerCase();

const sanitizeUser = (row) => {
  if (!row) return null;
  return {
    id: row.id,
    username: row.username,
    email: row.email,
    password: row.password,
    role: row.role,
    seller_id: row.seller_id,
    created_at: row.created_at,
  };
};

const runQuery = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.query(sql, params, (err, result) => {
      if (err) return reject(err);
      resolve(result);
    });
  });

// ------------------------------------
// REGISTER
// body: { username, email, password}
// ------------------------------------
export const register = async (req, res, next) => {
  try {
    let { username, email, password} = req.body;

    username = String(username || "").trim();
    email = normalizeEmail(email);
    password = String(password || "");
    

    if (!username || username.length < 2) {
      return res.status(400).json({ ok: false, message: "username is required." });
    }
    if (!email || !email.includes("@")) {
      return res.status(400).json({ ok: false, message: "Valid email is required." });
    }
    if (!password || password.length < 4) {
      return res.status(400).json({ ok: false, message: "Password must be at least 4 characters." });
    }

    const existing = await runQuery("SELECT id FROM users WHERE email = ? LIMIT 1", [email]);
    if (existing.length) {
      return res.status(409).json({ ok: false, message: "Email already exists." });
    }

    const insertRes = await runQuery(
      "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
      [username, email, password]
    );

    const userRows = await runQuery("SELECT * FROM users WHERE id = ? LIMIT 1", [insertRes.insertId]);

    return res.status(201).json({
      ok: true,
      message: "Registered successfully.",
      data: { user: sanitizeUser(userRows[0]) },
    });
  } catch (err) {
    return next(err);
  }
};

// ------------------------------------
// LOGIN
// body: { email, password }
// ------------------------------------
export const login = async (req, res, next) => {
  try {
    let { email, password } = req.body;

    email = normalizeEmail(email);
    password = String(password || "");

    if (!email || !email.includes("@")) {
      return res.status(400).json({ ok: false, message: "Valid email is required." });
    }
    if (!password) {
      return res.status(400).json({ ok: false, message: "Password is required." });
    }

    const rows = await runQuery("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
    if (!rows.length) {
      return res.status(401).json({ ok: false, message: "Invalid email or password." });
    }

    const userRow = rows[0];

    

    // Plain text compare (NOT SECURE)
    if (userRow.password !== password) {
      return res.status(401).json({ ok: false, message: "Invalid email or password." });
    }

    return res.status(200).json({
      ok: true,
      message: "Logged in successfully.",
      data: { user: sanitizeUser(userRow) },
    });
  } catch (err) {
    return next(err);
  }
};

// ------------------------------------
// ME
// GET /auth/me/:id  (or query userId)
// ------------------------------------
export const me = async (req, res, next) => {
  try {
    const userId = Number(req.params.id || req.query.userId);

    if (!userId) {
      return res.status(400).json({ ok: false, message: "Invalid userId." });
    }

    const rows = await runQuery("SELECT * FROM users WHERE id = ? LIMIT 1", [userId]);
    if (!rows.length) {
      return res.status(404).json({ ok: false, message: "User not found." });
    }

    return res.status(200).json({
      ok: true,
      data: { user: sanitizeUser(rows[0]) },
    });
  } catch (err) {
    return next(err);
  }
};
