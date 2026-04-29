import { Router } from "express";
import authMiddleware from "../middleware/middleware.js"
import {
  register, login, addExpense, getExpenses,
  updateExpbyId, deleteExpbyId, getTodaySummary,
  getCategorySummary, getMonthlySummary
} from "../controller/controller.js";


const ExpTracker = Router();

//registration and login routes
ExpTracker.post("/register", register);

ExpTracker.post("/login", login);



// dashboard route
ExpTracker.get("/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to dashboard",
    user: req.user
  });
});



//add expence route
ExpTracker.post("/expense", authMiddleware, addExpense);

//get expence by id route
ExpTracker.get("/expense/:id", authMiddleware, getExpenses);

//update Exp by Id
ExpTracker.put("/update/:id", authMiddleware, updateExpbyId);

//delete Exp by Id
ExpTracker.delete("/delete/:id", authMiddleware, deleteExpbyId);



//Analytics Routes
//get todays expense
ExpTracker.get('/todays-exp', authMiddleware, getTodaySummary);  //****8 */

//get category summury by id
ExpTracker.get('/category-summary', authMiddleware, getCategorySummary);   //****** */

//get monthly summury by id
ExpTracker.get('/monthly-summury/:id', authMiddleware, getMonthlySummary);









export default ExpTracker;