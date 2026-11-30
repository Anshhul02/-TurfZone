/*
 * Project: TurfZone
 * Author: Anshul Bhatt
 * Copyright (c) 2026 Anshul Bhatt.
 * All Rights Reserved.
 */
require("dotenv").config();

const express = require("express");
const path = require("path");
const cookieParser = require("cookie-parser");
const cors = require("cors");

const { ConnectmongoDb } = require("./connection");

const userRouter = require("./routes/user");
const adminRouter = require("./routes/admin");
const Addturf = require("./routes/addturf");
const Get = require("./routes/get");
const Send = require("./routes/send");
const paymentRoutes = require("./routes/payment");
const view = require("./routes/viewallbooking");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Routes
app.use("/", userRouter);
app.use("/", adminRouter);
app.use("/", Addturf);
app.use("/", Get);
app.use("/", Send);
app.use("/", view);

app.use("/payment", paymentRoutes);

// Static uploaded files
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// Connect database and start server
async function startServer() {
    try {
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is missing from server/.env");
        }

        await ConnectmongoDb(process.env.MONGODB_URI);

        app.listen(PORT, () => {
            console.log(`Server started on port ${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
}

startServer();
