const expenseTable = require("../models/expenseModel");

const addExpense = async (req, res) => {
  try {
    const { amount, desc, category } = req.body;
    const expenseData = await expenseTable.create({
      amount: amount,
      desc: desc,
      category: category,
    });
    res.status(201).send(expenseData);
  } catch (err) {
    console.log(err);
    res.status(500).send("Something Wrong!");
  }
};
const deleteExpenseData = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedExpense = await expenseTable.destroy({
      where: {
        id: id,
      },
    });
    res.status(200).send("Successfully deleted");
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong");
  }
};
const editExpenseData = async (req, res) => {
  try {
    const { id } = req.params;
    const { amount, desc, category } = req.body;
    const editedExpense = await expenseTable.update(
      {
        amount,
        desc,
        category,
      },
      {
        where: {
          id: id,
        },
      }
    );
    res.status(201).json(editedExpense);
  } catch (error) {
    res.status(500).json({ err: error.message });
  }
};
const getExpenseData = async (req, res) => {
  try {
    const expenseData = await expenseTable.findAll();
    if (!expenseData) {
      res.status(404).send("No data found");
    }
    res.status(200).json(expenseData);
  } catch (err) {
    console.log(err);
    res.status(500).send("Something went wrong");
  }
};
module.exports = {
  addExpense,
  deleteExpenseData,
  editExpenseData,
  getExpenseData,
};
