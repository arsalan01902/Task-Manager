const express = require("express");
const app = express();
const path = require("path");
const fs = require("fs");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");

/* Home page */
app.get("/", function (req, res) {
  fs.readdir("./files", function (err, files) {
    if (err) files = [];
    res.render("index", { files: files });
  });
});

/* Create file */
app.post("/create", function (req, res) {
  const filename = req.body.title.trim();

  if (!filename) return res.redirect("/");

  fs.writeFile(
    `./files/${filename}.txt`,
    req.body.details,
    function () {
      res.redirect("/");
    }
  );
});

/* Show file */
app.get("/files/:filename", function (req, res) {
  fs.readFile(
    `./files/${req.params.filename}`,
    "utf-8",
    function (err, filedata) {
      if (err) return res.send("File not found");
      res.render("show", {
        filename: req.params.filename,
        filedata: filedata,
      });
    }
  );
});

/* Edit page */
app.get("/edit/:filename", function (req, res) {
  res.render("edit", { filename: req.params.filename });
});

/* Rename file */
app.post("/edit", function (req, res) {
  const previous = req.body.previous;
  let newName = req.body.new.trim();

  if (!newName) return res.redirect("/");

  if (!newName.endsWith(".txt")) {
    newName = newName + ".txt";
  }

  fs.rename(
    `./files/${previous}`,
    `./files/${newName}`,
    function (err) {
      res.redirect("/");
    }
  );
});

app.listen(3000, function () {
  console.log("Server running on http://localhost:3000");
});
