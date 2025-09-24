const express = require("express");
const db = require("./utils/db-connection");
const expenseRouter = require("./routes/expenseRouter");
const cors = require("cors");
const app = express();
const expenseModel = require("./models/expenseModel");
app.use(cors());
app.use(express.json());
app.use("/expense", expenseRouter);

db.sync({ alter: true })
  .then(() => {
    app.listen(3000, () => {
      console.log("server is running.");
    });
  })
  .catch((err) => {
    console.log(err);
  });
