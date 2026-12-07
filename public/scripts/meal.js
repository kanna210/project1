const mealForm = document.getElementById("mealForm");

if (mealForm) {
    mealForm.addEventListener("submit", addMeal);
}

async function addMeal(e) {
    e.preventDefault();

    const meal = {
        mealName: document.getElementById("meal").value,
        userID: JSON.parse(localStorage.getItem("user")).userID
    };

    try {
        const response = await fetch("http://localhost:3000/meals/create", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(meal)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        alert("Meal added successfully!");
        await loadMeals();
        mealForm.reset();

    } catch (err) {
        alert(err.message);
    }
}

async function loadMeals() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!user) {
        alert("Please log in first.");
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:3000/meals/user/${user.userID}`
        );

        const meals = await response.json();

        if (!response.ok) {
            throw new Error(meals.message);
        }

        const mealList = document.getElementById("mealList");
        mealList.innerHTML = "";

        meals.forEach(meal => {
            const li = document.createElement("li");

            const mealName = document.createElement("span");
            mealName.textContent = meal.mealName;

            if (meal.crossedOut) {
                mealName.style.textDecoration = "line-through";
            }

            const crossOutButton = document.createElement("button");
            crossOutButton.textContent = meal.crossedOut ? "Restore" : "Cross out";

            crossOutButton.addEventListener("click", () => {
                crossOutMeal(meal.mealID);
            });

            // Delete button
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";

            deleteButton.addEventListener("click", () => {
                deleteMeal(meal.mealID);
            });

            li.appendChild(mealName);
            li.appendChild(crossOutButton);
            li.appendChild(deleteButton);

            mealList.appendChild(li);
        });

    } catch (err) {
        alert(err.message);
    }
}

async function crossOutMeal(mealID) {
    try {
        const response = await fetch(
            `http://localhost:3000/meals/update/${mealID}`,
            {
                method: "PUT"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        await loadMeals();

    } catch (err) {
        alert(err.message);
    }
}

async function deleteMeal(mealID) {
    const confirmDelete = confirm("Are you sure you want to delete this meal?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:3000/meals/delete/${mealID}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        await loadMeals();

    } catch (err) {
        alert(err.message);
    }
}

async function deleteAccount() {
    const user = JSON.parse(localStorage.getItem("user"));

    if (!confirm("Delete your account? If you are using this account with someone else, all shared meals will be deleted too.")) {
        return;
    }

    const response = await fetch(
        `http://localhost:3000/users/delete/${user.userID}`,
        { method: "DELETE" }
    );

    if (response.ok) {
        alert("Account deleted successfully!");
        localStorage.removeItem("user");
        window.location.href = "login.html";
    } else {
        alert("Failed to delete account.");
    }
}

loadMeals();