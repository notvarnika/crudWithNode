const express = require("express");
const path = require("path");
const mongoose = require("mongoose");

const app = express();
const router = require("./routes/mongodb/emp.js");

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));
app.use("/emp", router);

app.listen(3000, (error) => {
    if (error) {
        console.log(error.message);
        return;
    }

    mongoose.connect("mongodb://localhost:27017/emp")
    .then(()=>console.log("connecting to mongo db"))
    .catch((error)=>console.error("mongo bad"))

    console.log("Running server on: http://127.0.0.1:3000");
});