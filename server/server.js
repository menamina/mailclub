import "dotenv/config";

import express from "express";
import http from "node:http";
import { Server } from "socket.io";

import cors from "cors";
import cookieParser from "cookie-parser";

// import routes from "./router/routes.js";
import passport from "passport";

const port = process.env.PORT;

// --------- * -------- \\

const xprsServer = express();
const httpServer = http.createServer(xprsServer);

// --------- cors needs to be used with express plainly ---------- \\
xprsServer.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);

// --------- * SOCKET.IO * ---------- \\
const io = new Server(httpServer, {
  cors: {
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  },
});

xprsServer.use(passport.initialize());
xprsServer.use(express.json());
xprsServer.use(cookieParser());
// xprsServer.use("/", routes);

io.on("connection", (socket) => {
  console.log("socket connected", socket.id);

  socket.on("sendmsg", (data) => {
    console.log(data);
    socket.broadcast.emit("receivemsg", data);
  });
});

httpServer.listen(port, (error) => {
  if (error) {
    console.error("WHOMP :-(", error);
    return;
  }
  console.log(`yay :-)`);
});

export { xprsServer, io };

// ---- * ---- \\
// | xprsServer is for HTTP routes + middleware
// | io.on + io.use are for SOCKETS
// | http.Server.listen starts BOTH
