const Hapi = require('@hapi/hapi');
const routes = require('./routes');

const init = async () => {
  const server = Hapi.server({
    port: 9000, // Kriteria 1
    host: 'localhost',
    routes: { 
      cors: { origin: ['*'] },
      // Add this configuration for proper JSON parsing
      payload: {
        parse: true,
        allow: ['application/json']
      }
    }
  });

  server.route(routes);

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

process.on('unhandledRejection', (err) => {
  console.error(err);
  process.exit(1);
});

init();
