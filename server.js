import { WebSocketServer } from 'ws';
import { fileURLToPath } from 'url';
import path from 'path';
import open from 'open';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const launcherPath = path.join(__dirname, 'launcher.html');
open('file://' + launcherPath);

const wss = new WebSocketServer({ port: 8080 });
console.log('-- WebSocket server running on ws://localhost:8080 --');

wss.on('connection', (ws) => {
    console.log('🟢 Client connected');

    ws.on('message', (msg) => {
        console.log('💬', msg.toString());

        // Broadcast to everyone
        wss.clients.forEach(client => {
            if (client.readyState === ws.OPEN) {
                client.send(msg.toString());
            }
        });
    });

    ws.on('close', () => console.log('🔴 Client disconnected'));
});