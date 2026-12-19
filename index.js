import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { requestLogger } from "./middleware/logger.js";
import ordersRouter from "./routes/orders.js";
import drinksRouter from "./routes/drinks.js";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use(requestLogger);
app.use("/orders", ordersRouter);
app.use("/drinks", drinksRouter)
app.use((err, req, res, next) => {
  console.error(err);
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Internal Server Error." })
})

app.listen(PORT, () => {
  console.log(`MD Refreshments server running at http://localhost:${PORT}`);
});