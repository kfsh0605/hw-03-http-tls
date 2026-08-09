export function handleSocket(socket) {
    let buf = '';
    socket.on('data', (chunk) => {
        buf += chunk.toString('latin1');

        const headersEnd = buf.indexOf('\r\n\r\n');

        if (headersEnd === -1) {
            return;
        }

        const headerPart = buf.slice(0, headersEnd);

        const lines = headerPart.split('\r\n');

        const requestLine = lines[0];

        const [method, path] = requestLine.split(' ');

        const headers = {};

        for (let i = 1; i < lines.length; i++) {
            const line = lines[i];

            const colonIndex = line.indexOf(':');

            const key = line.slice(0, colonIndex).toLowerCase();

            const value = line.slice(colonIndex + 1).trim();

            headers[key] = value;
        }

        // Переменные для итогового статуса и тела ответа
        let status;
        let body;

        if (path === '/') {
            if (method !== 'GET') {
                status = '405 Method Not Allowed';
                body = 'method not allowed\n';
            } else {
                status = '200 OK';
                body = 'raw net server\n';
            }
        } else if (path === '/headers') {
            if (method !== 'GET') {
                status = '405 Method Not Allowed';
                body = 'method not allowed\n';
            } else {
                status = '200 OK';
                body = Object.entries(headers)
                    .map(([key, value]) => `${key}: ${value}`)
                    .join('\n') + '\n';
            }
        } else {
            status = '404 Not Found';
            body = 'not found\n';
        }

        const response =
            `HTTP/1.1 ${status}\r\n` +
            `Content-Type: text/plain\r\n` +
            `Content-Length: ${Buffer.byteLength(body)}\r\n` +
            `Connection: close\r\n` +
            `\r\n` +
            body;

        socket.write(response);

        socket.end();
    });
}