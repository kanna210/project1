const express = require("express")
const User = require("../models/user.js")
const router = express.Router()

router

.get('/getAllUsers', async (req, res) => {
    try {
        const users = await User.getAllUsers()
        res.send(users)
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

.post('/register', async (req, res) => {
    try {
        const user = await User.register(req.body)
        res.send({...user, password: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

.post('/login', async (req, res) => {
    try {
        const user = await User.login(req.body)
        res.send({...user, password: undefined})
    } catch(err) {
        res.status(401).send({message: err.message})
    }
})

// UPDATE Update user account
.put('/update/:userID', async (req, res) => {
    try {
        const result = await User.updateUser(
            req.params.userID,
            req.body
        );
        res.send({ message: "User updated successfully!" });
    } catch(err) {
        res.status(500).send({ message: err.message });
    }
})

// DELETE Delete account
router.delete('/delete/:userID', async (req, res) => {
    try {
        const result = await User.deleteUser(req.params.userID);
        res.send({ message: "Account deleted successfully!" });
    } catch (error) {
        res.status(500).send(error);
    }
});

module.exports = router