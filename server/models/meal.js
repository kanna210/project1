const { query } = require("./db_connect");

// CREATE - Add a new meal
async function createMeal(meal) {
    let sql = `
        INSERT INTO Meal(mealName, userID)
        VALUES(?, ?)
    `;

    let result = await query(sql, [meal.mealName, meal.userID]);

    return await getMealByID(result.insertId);
}

// READ Get a meal by its ID
async function getMealByID(mealID) {
    let sql = `
        SELECT * FROM Meal
        WHERE mealID = ?
    `;

    let meals = await query(sql, [mealID]);

    return meals[0];
}

module.exports = { createMeal, getMealByID };
