const express = require("express");

const app = express();
const PORT = 3000;

// Root route
app.get("/", (req, res) => {
  res.send("Food Delivery Service is Running 🚀");
});

// Menu API
app.get("/menu", (req, res) => {
  res.json({
    message: "Food Delivery API v2",
    menu: [
      { id: 1, item: "Pizza", price: 250 },
      { id: 2, item: "Burger", price: 120 },
      { id: 3, item: "Pasta", price: 200 },
      { id: 4, item: "Sandwich", price: 90 }
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Food Delivery Service running on port ${PORT}`);
});