const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

// Socket connection
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  // 1️⃣ Welcome message
  socket.emit('welcome', 'Welcome to the socket server');

  // 2️⃣ Client → Server message
  socket.on('sendMessage', (data) => {
    console.log('Client says:', data);

    socket.emit('serverReply', {
      message: 'Message received',
      original: data,
    });
  });

  // 3️⃣ Client requests data (like GET /users)
  socket.on('getUsers', () => {
    socket.emit('usersList', [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
    ]);
  });

  // Broadcast example
  socket.on('broadcast', (msg) => {
    console.log('Broadcasting message:', msg);
    socket.broadcast.emit('broadcastMessage', msg);
  });

  socket.on('disconnect', () => {
    console.log('Client disconnected');
  });
});

server.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
