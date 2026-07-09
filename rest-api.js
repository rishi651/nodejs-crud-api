const express = require("express");

const app = express();

app.use(express.json());

let users = [
  { id: 1, name: "Rishi" },
  { id: 2, name: "Maulik" }
];

// GET - All users
app.get("/users", (req, res) => {
  res.json(users);
});

// GET Single User
app.get("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(user);

});


// POST - Add a new user
app.post("/users", (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name
    };

    users.push(newUser);

    res.status(201).json({
        message: "User Added Successfully",
        user: newUser
    });
});


// POST - Add user
app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
  };

  users.push(newUser);
  res.status(201).json(newUser);
});

app.get("/", (req, res) => {
    res.send("Welcome to my REST API 🚀");
});

app.listen(3000, () => {
  console.log("REST API running on http://localhost:3000");
});


// PUT - Update user
app.put("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    const user = users.find(u => u.id === id);

    if (!user) {
        return res.status(404).json({
            message: "User not found"
        });
    }

    user.name = req.body.name;

    res.json({
        message: "User updated successfully",
        user
    });

});

// DELETE - Delete user
app.delete("/users/:id", (req, res) => {

    const id = parseInt(req.params.id);

    users = users.filter(u => u.id !== id);

    res.json({
        message: "User deleted successfully"
    });

});