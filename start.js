import { Deepstream } from '@deepstream/server';

const server = new Deepstream({
  server: { host: '0.0.0.0', port: 6020 },
  permission: { type: 'config' }
});

server.start().then(() => {
  console.log('✅ Deepstream running on 0.0.0.0:6020');
}).catch(err => {
  console.error('Failed to start Deepstream:', err);
});
