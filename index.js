import express from "express"
import exphbs from "express-handlebars";
import path from "path";


const app = express()
const port = 3500;

app.use(express.json());
// confi hablebar

app.engine("handlebars", exphbs.engine({defaultLayout: "main"}));
app.set("view engine", "handlebars");

app.use(express.static(path.join(process.cwd(),
"public")));

// middleware 
app.use(express.urlencoded({ extended: true }));
app.use(express.json())

let users =[
    { id: 1, name: "John Doe", email: "john.doe@example.com", role: "admin"},
    { id: 2, name: "Jane Smith", email: "jane.smith@example.com",  role: "user" },
    { id: 3, name: "Bob Johnson", email: "bob.johnson@example.com",  role: "user"},
    { id: 4, name: "Alice Brown", email: "alice.brown@example.com",  role: "admin" }
]
// let products = [
//     { id: 1, descp: "This is a description about our serves",},
 
// ]


const products = [
    {
        id: 1,
        name: "Men's Fashion Sandals",
        price: 15000,
        category: "Footwear",
        image: "/img/4.jpeg",
        description: "Step out in style with our comfortable and fashionable men's sandals. Perfect for casual outings and everyday use."
    },
    {
        id: 2,
        name: "Classic Men's Sneakers",
        price: 25000,
        category: "Footwear",
        image: "/img/5.jpeg",
        description: "Comfortable and stylish sneakers suitable for everyday activities."
    },
    {
        id: 3,
        name: "Women's Fashion Bag",
        price: 18000,
        category: "Accessories",
        image: "/img/6.jpeg",
        description: "A beautiful and elegant fashion bag for everyday use and special occasions."
    },
    {
        id: 4,
        name: "Men's Wrist Watch",
        price: 12000,
        category: "Accessories",
        image: "/img/7.jpeg",
        description: "A stylish wristwatch designed to complement your everyday appearance."
    }
];

let cart = [];

app.use((req, res, next) => {

    res.locals.cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    next();

});
// let orders = [
//     {id: 1, userId: 2, productId: 1},
//      {id: 2, userId: 1, productId: 4},
//       {id: 3, userId: 3, productId: 3},
//        {id: 4, userId: 4, productId: 2}
// ]

// root route

app.get("/", (req, res) =>{
    res.render("home", {title: "welcome", isAdmin: true})
});


app.get("/users", (req, res)=> {
    res.render("users", {
        title: "users page",
        users: users
    })
})



app.get("/shop", (req, res) => {
    res.render("shop", {
        title: "Shop | JamesSales Store",
        products: products
    });
});




app.get("/product/:id", (req, res) => {

    const productId = Number(req.params.id);

    const product = products.find(
        (item) => item.id === productId
    );

    if (!product) {
        return res.status(404).send("Product not found");
    }

    res.render("product-details", {
        title: product.name,
        product: product
    });

});
app.post("/cart/add/:id", (req, res) => {

    const productId = Number(req.params.id);

    const product = products.find(
        (item) => item.id === productId
    );

    if (!product) {
        return res.status(404).send("Product not found");
    }

    const existingItem = cart.find(
        (item) => item.id === productId
    );

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    res.redirect("/cart");

});

app.get("/cart", (req, res) => {

    const subtotal = cart.reduce(
        (total, item) => total + (item.price * item.quantity),
        0
    );

    const cartItems = cart.map(item => ({
        ...item,
        total: item.price * item.quantity
    }));

    res.render("cart", {
        title: "Shopping Cart | JamesSales Store",
        cart: cartItems,
        subtotal: subtotal
    });

});
app.post("/cart/increase/:id", (req, res) => {

    const productId = Number(req.params.id);

    const item = cart.find(
        (product) => product.id === productId
    );

    if (item) {
        item.quantity += 1;
    }

    res.redirect("/cart");

});

app.post("/cart/decrease/:id", (req, res) => {

    const productId = Number(req.params.id);

    const item = cart.find(
        (product) => product.id === productId
    );

    if (item && item.quantity > 1) {
        item.quantity -= 1;
    }

    res.redirect("/cart");

});
app.listen(port, () => console.log(`Server running on port ${port}`));

 