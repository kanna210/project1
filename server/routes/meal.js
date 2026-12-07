const express = require("express");
const Meal = require("../models/meal.js");
const router = express.Router();

// CREATE Add a meal
router.post("/create", async (req, res) => {
    try {
        const meal = await Meal.createMeal(req.body);
        res.send(meal);
    } catch(err) {
        res.status(401).send({message: err.message});
    }
});

// READ Get meal by ID
router.get("/:mealID", async (req, res) => {
    try {
        const meal = await Meal.getMealByID(req.params.mealID);
        res.send(meal);
    } catch(err) {
        res.status(401).send({message: err.message});
    }
});

// READ Get all meals created by a user
router.get("/user/:userID", async (req, res) => {
    try {
        const meals = await Meal.getMealsByUserID(req.params.userID);
        res.send(meals);
    } catch(err) {
        res.status(401).send({message: err.message});
    }
});

// UPDATE Cross out or restore a meal
router.put("/update/:mealID", async (req, res) => {
    try {
        const meal = await Meal.updateMeal(req.params.mealID);
        res.send(meal);
    } catch(err) {
        res.status(401).send({message: err.message});
    }
});

// DELETE Remove a meal
router.delete("/delete/:mealID", async (req, res) => {
    try {
        const result = await Meal.deleteMeal(req.params.mealID);
        res.send({ message: "Meal deleted successfully!" });
    } catch(err) {
        res.status(401).send({message: err.message});
    }
});

module.exports = router;