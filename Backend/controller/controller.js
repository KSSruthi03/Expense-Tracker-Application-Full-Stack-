// controllers/authController.js
import TrackerModel from "../model/model.js";
import Expense from "../model/expModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";



//***************1. REGISTER**********************
export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await TrackerModel.create({
      name,
      email,
      password: hashedPassword,
    });

    res.json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





//**********************2.LOGIN*****************
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await TrackerModel.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    // check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Wrong password" });

    // create token
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





//*****************3. Add Expense*********************** 
export const addExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;

    const expense = await Expense.create({
      title,
      amount,
      category,
      user: req.user.userId   // 🔥 from middleware
    });

    res.json(expense);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};




//*******************4. Get Expense by user id************
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.userId   // 🔐 only this user's data
    });

    res.json(expenses);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};




//*************5. Update Expense by Exp-id*******************
export const updateExpbyId = async (req, res) => {
  const id = req.params.id;

  try {
    const updatedExpense = await Expense.findOneAndUpdate(
      {
        _id: id,
        user: req.user.userId   // 🔐 security fix
      },
      req.body,   // simpler + flexible
      {  returnDocument: "after" }
    );

    if (!updatedExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({
      status: "Success",
      message: "Expense updated successfully",
      data: updatedExpense
    });

  } catch (err) {
    res.status(500).json({
      message: "Error updating expense",
      error: err.message
    });
  }
};





//***************6. Delete Expense by Exp-id*******************
export const deleteExpbyId = async (req, res) => {
  const id = req.params.id;
  console.log(id);

  try {
    const deleteExpense = await Expense.findOneAndDelete({
      _id: id,
      user: req.user.userId   // 🔐 important
    });
    console.log(deleteExpense);
    

    if (!deleteExpense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    res.status(200).json({
      status: "Success",
      message: "Expense deleted successfully",
      data: deleteExpense
    });

  } catch (err) {
    res.status(500).json({
      message: "Error deleting expense",
      error: err.message
    });
  }
};






//*****************Analytics-Total-Expence******************* 

//****7. Get today’s expenses of the logged-in user*********
export const getTodaySummary = async (req, res) => {
  try {
    const start = new Date();
    start.setHours(0, 0, 0, 0);

    const end = new Date();
    end.setHours(23, 59, 59, 999);

    // Get today's expenses
    const expenses = await Expense.find({
      user: req.user.userId,
      date: { $gte: start, $lte: end }
    }).sort({ date: -1 });

    // Calculate total
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);

    res.status(200).json({
      message: "Today's expense summary",
      total,
      count: expenses.length,   // optional but useful 👍
      expenses
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};





// //*****************8. Get Category Summary of user by id****************** 
// export const getCategorySummary = async (req, res) => {
//   try {
//     // 1. Get all expenses of user
//     const expenses = await Expense.find({
//       user: req.user.userId
//     });

//     // 2. Create empty object
//     const summary = {};

//     // 3. Loop through expenses
//     expenses.forEach((exp) => {
//       if (summary[exp.category]) {
//         summary[exp.category] += exp.amount;
//       } else {
//         summary[exp.category] = exp.amount;
//       }
//     });

//     res.json({ message: 'Expense Summary', data: summary });

//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };



export const getCategorySummary = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const expenses = await Expense.find({
      user: req.user.userId,
      date: { $gte: today, $lt: tomorrow }
    });

    const summary = {};

    expenses.forEach((exp) => {
      if (summary[exp.category]) {
        summary[exp.category] += exp.amount;
      } else {
        summary[exp.category] = exp.amount;
      }
    });

    res.json({ message: "Today's Summary", data: summary });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

//*******************9. Get Monthly Summary ****************** 
export const getMonthlySummary = async (req, res) => {
  try {
    const expenses = await Expense.find({
      user: req.user.userId
    });

    const summary = {};

    expenses.forEach((exp) => {
      const month = new Date(exp.date).toLocaleString("default", {
        month: "short"
      });

      summary[month] = (summary[month] || 0) + exp.amount;
    });

    res.json({ data: summary });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};