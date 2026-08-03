import tls from 'node:tls';
import { readFileSync } from 'node:fs';
import { handleSocket } from './request-handler.js';

const options = {
    key: readFileSync('key.pem'),
    cert: readFileSync('cert.pem'),
};

const server = tls.createServer(options, handleSocket);

server.listen(3443, () => {
    console.log('HTTPS-сервер слушает порт 3443');
});