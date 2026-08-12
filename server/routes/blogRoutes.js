const express = require("express");

const router = express.Router();

router.post("/", (req, res) => {
  const { title, content, author } = req.body;

  if (!title || !content || !author) {
    return res.status(400).json({
      message: "Title, content and author are required",
    });
  }

  res.status(201).json({
    message: "Blog created successfully",
    blog: {
      title,
      content,
      author,
      createdAt: new Date(),
    },
  });
});

module.exports = router;