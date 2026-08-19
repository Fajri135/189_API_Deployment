const express = require("express");
const connectDatabase = require("./config/db");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let databaseReady = false;
let databasePromise = null;

app.use(async (req, res, next) => {
  try {
    if (!databaseReady) {
      if (!databasePromise) {
        databasePromise = connectDatabase();
      }

      await databasePromise;
      databaseReady = true;
    }

    next();
  } catch (error) {
    console.error("Database initialization failed", error.message);

    databasePromise = null;

    return res.status(500).json({ error: "Database initialization failed" });
  }
});

// Arahkan ke file routes/api.js
app.use("/api", require("./routes/api"));

// Baris rute Anda
app.use("/api", require("./routes/api"));

// --- Tambahkan ini di bawah app.use("/api", ...) ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
module.exports = app;