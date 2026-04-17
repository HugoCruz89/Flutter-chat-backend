const express = require("express");
require("dotenv").config();

// database connection
require("./database/config").connectDB();




// app the express application
const app = express();

app.use(express.json());

const path = require("path");

const PORT = process.env.PORT;

// node server
const server = require("http").createServer(app);
module.exports.io = require("socket.io")(server, {
  /* options */
});

require("./sockets/socket");
// path to the public directory
const publicPath = path.resolve(__dirname, "public");
app.use(express.static(publicPath));

// Middleware to parse JSON bodies
app.use(express.json());

// Sample route
app.get("/", (req, res) => {
  res.send("Hello World!");
});


// mis rutas
app.use("/api/login", require("./routes/auth"));
app.use("/api/usuarios", require("./routes/usuarios"));
app.use("/api/mensajes", require("./routes/mensajes"));
// Start the server
server.listen(PORT, (error) => {
  if (error) throw new Error(error);
  console.log(`Server is running at  http://localhost:${PORT}!!`);
});

module.exports = app;
