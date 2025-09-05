// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
app.use(express.static('public'));   // Serve files from /public folder

const server = http.createServer(app);
const io = new Server(server);

// Handle socket connections
io.on('connection', socket => {
  console.log('User connected:', socket.id);

  socket.on('join-room', () => {
    socket.broadcast.emit('user-connected', socket.id);
  });

  socket.on('signal', data => {
    const { target, type, payload } = data;
    io.to(target).emit('signal', { from: socket.id, type, payload });
  });

  socket.on('chat-message', msg => {
    socket.broadcast.emit('chat-message', msg);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    socket.broadcast.emit('user-disconnected', socket.id);
  });
});

// Start server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
