let io;

const initializeSocket = (socketIo) => {
  io = socketIo;
  io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });
};

const getIo = () => io;

module.exports = { initializeSocket, getIo };