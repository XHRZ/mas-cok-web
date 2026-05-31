const express = require('express');
const WebSocket = require('ws');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('web'));

let clients = [];

app.post('/notify', (req, res) => {
  const { phone, message } = req.body;
  clients.forEach(ws => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({ phone, message }));
    }
  });
  res.json({ status: 'ok', sent: clients.length });
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'web', 'index.html'));
});

const server = app.listen(process.env.PORT || 3000, () => {
  console.log('Mas Cok udah melek di port', process.env.PORT || 3000);
});

const wss = new WebSocket.Server({ server });
wss.on('connection', ws => {
  clients.push(ws);
  ws.on('close', () => {
    clients = clients.filter(c => c !== ws);
  });
});