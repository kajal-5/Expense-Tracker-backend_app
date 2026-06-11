const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");


// GET all expenses
router.get("/", async (req, res) => {
  try 
  {
    // const expense = await Expense.find();
    const userEmail = req.query.userEmail;

    const expense = await Expense.find( userEmail ? {userEmail} : {});
    res.json(expense);
  } 
  catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// ADD expense
router.post("/", async (req, res) => {
  try {
    const newExpense = await Expense.create({
        ...req.body,
        userEmail: req.body.userEmail
    });

    res.status(201).json({
      message: "Expense Added Successfully",
      data: newExpense,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// UPDATE expense
router.put("/:id", async (req, res) => {
  try {
    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedExpense);
  } catch (error) {
    res.status(500).json({
      message: "Error updating expense",
    });
  }
});


// DELETE expense
router.delete("/:id", async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);

    res.json({
      message: "Expense deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting expense",
    });
  }
});

module.exports = router;