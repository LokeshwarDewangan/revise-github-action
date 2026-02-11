import express from "express";

const app = express();
const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.json({
    message: "Hello from docker !",
  });
});

app.listen(PORT, () => {
  console.log(`Server is listening at PORT : ${PORT}`);
});
