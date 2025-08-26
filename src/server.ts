import express from 'express';
import { createServer } from 'http';
import { Server as SocketServer } from 'socket.io';
import app from './app';
import { initWebSockets } from './websockets';
import { PORT } from './config';

const server = createServer(app);
const io = new SocketServer(server);
initWebSockets(io);

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});