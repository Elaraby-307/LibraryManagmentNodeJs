
require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");

const bookRoutes = require("./routes/booksRoutes");
const authRoutes = require("./routes/authRoutes");
const memberRoutes = require("./routes/memberRoutes");
const borrowRoutes = require("./routes/borrowRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const reportRoutes = require("./routes/reportRoutes");
const errorHandler = require("./middleWares/errorHandler")



// Express App Init
const app = express();




// Middlewares
app.use(express.json());
app.use(cors());
app.use("/api/auth",authRoutes);
app.use("/api/books",bookRoutes);
app.use("/api/members", memberRoutes);
app.use("/api/borrow", borrowRoutes);
app.use("/api/reservations", reservationRoutes);
app.use("/api/reports", reportRoutes);

//Global ERROR HANDLER
app.use(errorHandler)



// Connect Database
connectDB();


// Dummy Route (لحد ما نضيف باقي الروتس)
app.get("/", (req, res) => {
  res.send("Library API is running...");
});

// Start Server
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});














