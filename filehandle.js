const express = require("express");
const fs = require ("fs").promises;
const path = require("path");

const app = express();
const PORT = 3000;


app.use(express.static(__dirname));

app.get('/read', (req, res) => {
    fs.readFile(req.query.name, 'utf8', (err, data) => {
        if (err) return res.send("File not found.");
        res.send(data);
    });
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));