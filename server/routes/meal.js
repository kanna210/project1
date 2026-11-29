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

module.exports = router;