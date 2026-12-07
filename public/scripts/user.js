// REGISTER
let registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", register);
}

async function register(e) {
    e.preventDefault();

    const user = {
        userName: document.getElementById("username").value,
        firstName: document.getElementById("first-name").value,
        lastName: document.getElementById("last-name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    const repeatPassword = document.getElementById("psw-repeat").value;

    if (user.password !== repeatPassword) {
        alert("Passwords do not match!");
        return;
    }

    try {
        const response = await fetch("http://localhost:3000/users/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        alert("Registration successful!");
        window.location.href = "items.html";

    } catch (err) {
        alert(err.message);
    }
}


// LOGIN
let loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", login);
}

async function login(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    const user = {
        userName: username,
        email: username,
        password: password
    };

    try {
        const response = await fetch("http://localhost:3000/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(user)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message);
        }

        localStorage.setItem("user", JSON.stringify(data));

        alert("Login successful!");
        window.location.href = "items.html";

    } catch (err) {
        alert(err.message);
    }
}
