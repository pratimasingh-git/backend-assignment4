
require("dotenv").config();

const express = require("express");
const http = require("http");
const cors = require("cors");

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");
const { Server } = require("socket.io");
const { protect, authorize } = require("./Middleware/authMiddleware");


const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

// ADMIN ONLY ROUTE
app.get(
    "/api/admin",
    protect,
    authorize("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin! Access granted."
        });
    }
);

connectDB();

app.get("/", (req, res) => {
    res.send("Secure Connect Server is Running!");
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("sendMessage", (data) => {
        io.emit("receiveMessage", {
            message: data.message,
            sender: data.sender,
            time: new Date()
        });
    });

    socket.on("disconnect", () => {
        console.log("User disconnected:", socket.id);
    });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
