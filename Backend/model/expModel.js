// model/expenseModel.js

import mongoose from "mongoose";
// import categories from "../utils/categories.js";

const expenseSchema = new mongoose.Schema({
  title: {
  type: String,
  required: true
},

amount: {
  type: Number,
  required: true
},

  category: {
    type: String,
    enum: ["Food", "Shopping", "Travel", "Bills", "Entertainment"],   // 🔥 using external enum
    required: true
  },

   date: {
  type: Date,
  default: Date.now
},

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

});

const Expense = mongoose.model("Expense", expenseSchema);

export default Expense;