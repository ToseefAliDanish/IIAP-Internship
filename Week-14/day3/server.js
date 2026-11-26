const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");

const app = express();

const server = http.createServer(app);

const io = new Server(server);

const PORT = 3000;

// Serve frontend
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

// Initial system data
let systems = [
    {
        id: 1,
        name: "CUPPS",
        category: "Passenger Processing",
        status: "Online"
    },
    {
        id: 2,
        name: "BRS",
        category: "Baggage Reconciliation",
        status: "Online"
    },
    {
        id: 3,
        name: "Airport Network",
        category: "Network Infrastructure",
        status: "Online"
    },
    {
        id: 4,
        name: "Check-in System",
        category: "Passenger Processing",
        status: "Maintenance"
    },
    {
        id: 5,
        name: "Boarding System",
        category: "Boarding Operations",
        status: "Online"
    },
    {
        id: 6,
        name: "Database Server",
        category: "Server Infrastructure",
        status: "Online"
    }
];

// Send current systems to connected clients
io.on("connection", (socket) => {

    console.log("Client connected:", socket.id);

    socket.emit("initial-data", systems);

    socket.on("disconnect", () => {
        console.log("Client disconnected:", socket.id);
    });

});

// Change system status
function updateSystemStatus() {

    const index = Math.floor(Math.random() * systems.length);

    const system = systems[index];

    const statuses = [
        "Online",
        "Offline",
        "Maintenance"
    ];

    const oldStatus = system.status;

    let newStatus = statuses[
        Math.floor(Math.random() * statuses.length)
    ];

    // Avoid broadcasting an unchanged status
    if (newStatus === oldStatus) {
        newStatus = statuses.find(status => status !== oldStatus);
    }

    system.status = newStatus;

    const update = {
        id: system.id,
        name: system.name,
        oldStatus,
        newStatus,
        time: new Date().toLocaleTimeString()
    };

    console.log("System updated:", update);

    // Broadcast updated data to all clients
    io.emit("system-update", {
        systems,
        update
    });

}

// Simulate an update every 5 seconds
setInterval(updateSystemStatus, 5000);

// Start server
server.listen(PORT, () => {
    console.log(`Live Status Board running at http://localhost:${PORT}`);
});