import { Deepstream } from '@deepstream/server';

const server = new Deepstream({});

// override defaults here:
server.set('host', '0.0.0.0');
server.set('port', 6020);

server.start().then(() => {
  console.log('✅ Deepstream running on 0.0.0.0:6020');
}).catch(err => {
  console.error('Failed to start Deepstream:', err);
});