import express from "express";
import cors from "cors";
//  Import your module routers 
import authRouter from "./modules/auth/auth.controller.js";
import userRouter from "./modules/user/user.controller.js";
import sellersRouter from "./modules/sellers/sellers.controller.js";
import reviewRouter from "./modules/review/review.controller.js";
import verification_docRouter from "./modules/verification_doc/verification_doc.controller.js";
import ordersRouter from "./modules/orders/orders.controller.js";
import gameRouter from "./modules/game/game.controller.js";
import escrowRouter from "./modules/escrow/escrow.controller.js";
import disputeRouter from "./modules/dispute/dispute.controller.js";

export const bootstrap = () => {
  const app = express();
  app.set("etag", false);

  // -----------------------------
  // Middlewares
  // -----------------------------
  app.use(express.json());

  // CORS — must be before all routes
  app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
  }));
  // -----------------------------
  // Main Router (API Mount)
  // -----------------------------
  app.use("/auth", authRouter);
  app.use("/users", userRouter);
  app.use("/sellers", sellersRouter);
  app.use("/reviews", reviewRouter);
  app.use("/verification_doc", verification_docRouter);
  app.use("/orders", ordersRouter);
  app.use("/game", gameRouter);
  app.use("/escrow", escrowRouter); 
  app.use("/dispute", disputeRouter);
  // -----------------------------
  // 404 Handler
  // -----------------------------
  app.use((req, res) => {
    res.status(404).json({ ok: false, message: "Route not found" });
  });

  // -----------------------------
  // Error Handler
  // -----------------------------
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(err.status || 500).json({
      ok: false,
      message: err.message || "Server error",
    });
  });

  return app;
};