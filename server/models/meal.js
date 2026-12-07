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

// READ Get a meal by its ID. one specific meal.
async function getMealByID(mealID) {
    let sql = `
        SELECT * FROM Meal
        WHERE mealID = ?
    `;

    let meals = await query(sql, [mealID]);

    return meals[0];
}

// READ Get all meals created by a user
async function getMealsByUserID(userID) {
    let sql = `
        SELECT * FROM Meal
        WHERE userID = ?
    `;
    return await query(sql, [userID]);
}

// UPDATE Cross out or restore a meal
async function updateMeal(mealID) {
    let sql = `
        UPDATE Meal
        SET crossedOut = NOT crossedOut
        WHERE mealID = ?
    `;

    await query(sql, [mealID]);

    return await getMealByID(mealID);
}

// DELETE Remove a meal
async function deleteMeal(mealID) {
    let sql = `
        DELETE FROM Meal
        WHERE mealID = ?
    `;

    return await query(sql, [mealID]);
}

module.exports = {createMeal, getMealByID, getMealsByUserID, updateMeal, deleteMeal };
