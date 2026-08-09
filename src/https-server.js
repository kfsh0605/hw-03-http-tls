import tls from 'node:tls';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleSocket } from './request-handler.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const keyPath = path.join(__dirname, '..', 'key.pem');
const certPath = path.join(__dirname, '..', 'cert.pem');

const options = {
    key: readFileSync(keyPath),
    cert: readFileSync(certPath),
};

const server = tls.createServer(options, handleSocket);

server.listen(3443, () => {
    console.log('HTTPS-сервер слушает порт 3443');
});