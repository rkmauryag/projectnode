const app = require("./app");

const PORT = process.env.PORT || 5000;

console.log("Starting server...");

const server = app.listen(PORT, () => {
    console.log(`Server Running on ${PORT}`);
});

server.on("error", (err) => {
    console.error("Server error:", err);
});