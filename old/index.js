// const maths = require('./custom_module/maths');

// const maths = require('./test/test.js');

// console.log(maths.formatCurrency(1000)); // Output: ₦1,000.00

// console.log(maths.formatCurrency(1000, "USD", "en-US")); // Output: $1,000.00


// console.log(maths.formatCurrency(1000, "GBP", "en-GB"));

// console.log(maths.formatCurrency(4900, "JPY", "en-JP"));

// console.log(maths.formatCurrency(6700, "EURO", "en-ER"));
// const os = require("os");


// console.log(os.platform())
// console.log("CPU count: ", os.cpus().length)
// console.log("Free memory: ", os.freemem())
// console.log("Total memory: ", os.totalmem())
// console.log("hostname: ", os.hostname())
// console.log("Cpu: ", os.cpus())

// const fs = require('fs')
// fs.writeFileSync('data.txt', 'Hello this is a native feature from Node Js');
// const data = fs.readFileSync('data.txt', 'utf-8');
// console.log(data);

// fs.appendFileSync('data.txt', '\nAppend this line to only');
// const readline = require('readline');
// const rl = readline.createInterface({
//   input: process.stdin,
//   output: process.stdout
// });

// rl.question('what is your name? ', (answer) => {
//   console.log(`Hello, ${answer}!`);
//   rl.close();
// });

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// console.log("\n------STUDENT MANAGEMENT SYSTEM------");
// console.log('1. Register a student');
// console.log('2. View all students');
// console.log('3. Search for a student');
// console.log('4. Update student information');
// console.log('5. Delete a student');
// console.log('6. Exit');

// rl.question('\nwhat would you like to do? select an option (1-6): ',(answer) => {
//         switch  (answer ) {
//             case '1':
//                 console.log(' you selected : Register a student');
//                 break;
//             case'2':
//                 console.log('you selected : View all students');
//                 break;
//         }
    
// });

// assignment 1
// const fs = require('fs');
// const readline = require('readline');
// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });
// rl.question('What is your name? ', (answer) => {
//     console.log(`Hello, ${answer}!`);
   

// fs.writeFileSync('user-log.txt', answer);
//  console.log('Your information has been saved!');
//     rl.close();

// });


// const os = require('os');

// const totalMemory = os.totalmem() / (1024 ** 3);
// const freeMemory = os.freemem() / (1024 ** 3);

// const systemInfo = `
// Platform: ${os.platform()}
// Hostname: ${os.hostname()}
// CPU Count: ${os.cpus().length}
// Free Memory: ${freeMemory.toFixed(2)} GB
// Total Memory: ${totalMemory.toFixed(2)} GB
// `;

// fs.appendFileSync('user-log.txt', systemInfo);


// console.log('System information saved successfully!');

// const http = require('http');

// const server = http.createServer((req, res)=>{
//     res.writeHead(200, { 'Content-Type': 'text/plain'});
//     res.end('Hello from Node js server')
// });

// const server = http.createServer((req, res)=>{
//    if(req.url == '/' && req.method === 'GET'){
//     res.writeHead(200, { 'Content-Type': 'text/plain'});
//     res.end('Welcome to the homepage')
//    }
//     else if (req.url === '/about' && req.method == 'GET'){
//          res.writeHead(200, { 'Content-Type': 'text/plain'});
//          res.end('Welcome to the about page')
//     }else {
//          res.writeHead(404, { 'Content-Type': 'text/plain'});
//          res.end('Page Not Found')
//     }
// });

// server.listen(3000, () => console.log(`Server running on http://localhost:${3000}`))



// const express = require('express');
// import express from 'express';
// const app = express();
// const port = 3500;

// app.use(express.json());
// let users =[
//     { id: 1, name: "John Doe", email: "john.doe@example.com" },
//     { id: 2, name: "Jane Smith", email: "jane.smith@example.com" },
//     { id: 3, name: "Bob Johnson", email: "bob.johnson@example.com" },
//     { id: 4, name: "Alice Brown", email: "alice.brown@example.com" }
// ]

// app.get("/", (req, res) =>{
//  res.status(200).json({ message: "Welcome to the homepage" });
// });

// app.get("/users/all", (req, res) => {
//     res.status(200).json(users);
// });

// app.get("/users/:id", (req, res) => {
//     const user = users.find(u => u.id === parseInt(req.params.id));
//     if (!user) {
//         return res.status(404).json({ message: "User not found" });
//     }
//     res.status(200).json({data : user});
// });

// app.post ("/users", (req, res) => {
//     const { name, email } = req.body;
//     const newUser = { 
//         id: users.length + 1, 
//         name,
//         email 
//     };
//     users.push(newUser);
//     res.status(201).json({ message: "User created", data: newUser });
// });

// // update user

// app.put("/users/:id", (req, res) =>{
// const { name, email } = req.body;
// const user = users.find(u => u.id === parseInt(req.params.id));
// if (!user){
//     return res.status(404).json({ message: "User not found" });
// }
// user.name = name || user.name;
// user.email = email || user.email;

// res.status(200).json({ message: "User updated", data: user });
// });
// app.listen(port, () => console.log(` 🧨🧨Server running on http://localhost:${port}`))

// // delete user
// app.delete("/users/:id", (req, res) => {
// const user =users.find(u => u.id === parseInt (req.params.id));
// if (!user){
//     return res.status(404).json ({message: "user not found"});
// }
// users = users.filter(u => u.id !== parseInt(req.params.id));
// res.status(200).json({
//      message: "User deleted",
//         data: user
//     });
// });

// assigmnet 


// import express from "express";
// const app = express();
// const port = 3500;

// let products = [
//     {
//         id: 1,
//         name: "Samsung Galaxy S24",
//         price: 850000,
//         category: "Electronics",
//         stock: 10
//     },
//     {
//         id: 2,
//         name: "HP Laptop",
//         price: 1200000,
//         category: "Computers",
//         stock: 5
//     },
//     {
//         id: 3,
//         name: "Nike Sneakers",
//         price: 75000,
//         category: "Fashion",
//         stock: 20
//     }
// ];

// let customers = [
//     {
//         id: 1,
//         name: "John",
//         email: "john@gmail.com",
//         phone: "08012345678"
//     },
//     {
//         id: 2,
//         name: "David",
//         email: "david@gmail.com",
//         phone: "08098765432"
//     },
//     {
//         id: 3,
//         name: "Mary",
//         email: "mary@gmail.com",
//         phone: "08123456789"
//     }
// ];

// let orders = [
//     {
//         id: 1,
//         customerId: 1,
//         productId: 2,
//         quantity: 1,
//         totalPrice: 1200000
//     },
//     {
//         id: 2,
//         customerId: 2,
//         productId: 1,
//         quantity: 2,
//         totalPrice: 1700000
//     },
//     {
//         id: 3,
//         customerId: 1,
//         productId: 3,
//         quantity: 2,
//         totalPrice: 150000
//     }
// ];

// app.use(express.json());

// app.get("/products", (req, res) => {
//     res.status(200).json({
//         message: "All products retrieved",
//         data: products
//     });
// });

// app.get("/customers", (req, res) => {
//     res.status(200).json({
//         message: "All customers retrieved",
//         data: customers
//     });
// });

// app.get("/orders/:customerId", (req, res) => {

//     const customerId = parseInt(req.params.customerId);

//     const customer = customers.find(c => c.id === customerId);

//     if (!customer) {
//         return res.status(404).json({
//             message: "Customer not found"
//         });
//     }

//     const customerOrders = orders.filter(
//         order => order.customerId === customerId
//     );

//     res.status(200).json({
//         message: "Customer orders retrieved",
//         customer: customer,
//         data: customerOrders
//     });
// });

// app.listen(port, () => {
//     console.log(`Server running on port ${port}`);
// });