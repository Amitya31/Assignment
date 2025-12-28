import express from "express";
import {WebSocketServer} from "ws";
import http from "http"
const app = express();

const server = http.createServer(app)
const wss = new WebSocketServer({server})

// on connection establishment
wss.on("connection",(ws)=>{
    console.log("user connected");
    //on sending the message
    ws.send("Hello Every one")

    ws.on("message",(message)=>{
        console.log(message);

        ws.send("Hello Sir")
    })
    ws.on("close", () => {
    console.log("Client disconnected");
  });
})

server.listen(3000,()=>{
    console.log("server listening on port 3000")
})
