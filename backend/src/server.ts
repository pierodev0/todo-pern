import express from "express";
const server: express.Application = express();

server.use(express.json());

export { server };
