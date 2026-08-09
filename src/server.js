import net from 'node:net';
import {handleSocket} from './request-handler.js';

const server = net.createServer(handleSocket);

server.listen(3000, () => {
    console.log('Сервер слушает порт 3000');
});