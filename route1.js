import express from "express";
const app = express();

app.use(express.json()); // To parse JSON bodies

app.post('/users', (req, res) => {
    const newUser = req.body;
    // Simulate adding a new user
    res.status(201).send(`New user ${newUser.name} added successfully.`);
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
})