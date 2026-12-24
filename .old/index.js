import express from "express"
const app = express()
const port = 3500;

app.use(express.json());

let users =[
    { id: 1, name: "John Doe", email: "john.doe@example.com" },
    { id: 2, name: "Jane Smith", email: "jane.smith@example.com" },
    { id: 3, name: "Bob Johnson", email: "bob.johnson@example.com" },
    { id: 4, name: "Alice Brown", email: "alice.brown@example.com" }
]
let products = [
    { id: 1, title: "playstation", price: 10.99 },
    { id: 2, title: "Shoe", price: 19.99 },
    { id: 3, title: "Bag", price: 5.99 },
    { id: 4, title: "Clothes", price: 15.99 }
]
let orders = [
    {id: 1, userId: 2, productId: 1},
     {id: 2, userId: 1, productId: 4},
      {id: 3, userId: 3, productId: 3},
       {id: 4, userId: 4, productId: 2}
]

app.listen(port, () => console.log(`Server running on port ${port}`));

// Root Routes


// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to our API");
});

// Users Route
app.get("/users", (req, res) => {
    res.status(200).json(users);
});

// Products Route
app.get("/products", (req, res) => {
    res.status(200).json(products);
});

// Orders Route
app.get("/orders", (req, res) => {
    res.status(200).json(orders);
});