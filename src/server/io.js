import { Server } from 'socket.io';

import logger from './logger.js';


let ioServer;

const activeRooms = {};


const socketSetup = (httpServer) => {
	ioServer = new Server(httpServer);

	ioServer.on('connection', (socket) => {
		// On join, user debug logs that they connected and joins a personal room
		logger.debug(`User ${socket.id} connected`);
		socket.join(`${socket.id}`);

		// on disconnect, debug log that they disconnected
		socket.on('disconnect', () => logger.debug(`User ${socket.id} disconnected`));

		// when they request open rooms, send them open rooms list
		socket.on('requestOpenRooms', () => ioServer.to(`${socket.id}`).emit('sendOpenRooms', JSON.stringify(Object.keys(activeRooms))));

		// add user to room when they request to join
		socket.on('joinRoom', (room) => {
			socket.join(room);
			activeRooms[room] += 1;
		});

		socket.on('leaveRoom', (room) => {
			socket.leave(room);
			activeRooms[room] -= 1;
			if (!activeRooms[room]) delete activeRooms[room];
		});

		// when message is send, relay to all users in the room
		socket.on('sendMessage', (room, user, message) => ioServer.to(room).emit('getMessage', user, message));

		socket.on('createRoom', (room) => { if (!activeRooms[room]) activeRooms[room] = 0; });
	});
};

export default socketSetup;
