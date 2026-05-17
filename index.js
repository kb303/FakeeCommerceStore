const express = require("express");
const app = express();
const port = 3000;

const fakeStoreRoutes = require("./routes/fakeStoreRoutes");

app.use("/", fakeStoreRoutes);

app.get("/fakeStore", (req, res) => {
  res.sendFile(__dirname + "/public/index.html");
});

app.listen(port, () => {
  console.log(`Example app listening at 
http://localhost:${port}`);
});
