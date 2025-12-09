import WebSocket from 'ws';

const ws = new WebSocket('ws://127.0.0.1:3001/');

ws.on('open', () => {
  console.log('CLIENT: open');
  ws.send(Buffer.from('hello'));
});

ws.on('message', (data) => {
  console.log('CLIENT: message len=', data && data.length);
});

ws.on('error', (err) => {
  console.error('CLIENT: error', err && err.message);
});

ws.on('close', (code, reason) => {
  console.log('CLIENT: close', code, reason && reason.toString());
  process.exit(0);
});

setTimeout(()=>{ console.log('CLIENT: timeout, exiting'); process.exit(0); }, 5000);
