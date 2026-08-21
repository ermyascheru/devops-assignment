const express = require("express");
const { Pool } = require("pg");

const app = express();

const PORT = process.env.PORT || 3000;

const pool = new Pool({
    host: process.env.DB_HOST || "localhost",
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME || "devopsdb",
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres"
});

app.get("/", (req, res) => {
    res.send(`
        <h1>DevOps Assignment</h1>
        <p>Node.js + Docker + PostgreSQL</p>
    `);
});

app.get("/health", async (req, res) => {
    try {
        await pool.query("SELECT NOW()");

        res.json({
            status: "OK",
            database: "Connected"
        });
    } catch (error) {
        console.error("Database error:", error);

        res.status(500).json({
            status: "ERROR",
            database: "Disconnected"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});