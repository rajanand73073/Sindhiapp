import * as dotenv from 'dotenv';
dotenv.config();

import config from './config/config';
import * as express from 'express';
import sequelize from './services/sequelize';
import association from './models/association';
import passport, { authenticateSocket } from './services/passport';
passport.initialize();

import router from './router';
import start from './start/start';
import path = require('path');
import { requestLog } from './services/log.service';
import { createServer } from 'http';
import { Server } from 'socket.io';
const cors = require('cors');

const app: express.Application = express();
const httpServer = createServer(app);

const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
  },
});
global.socketIO = io;

if (config.LOGS_ENABLE == 'true') {
  app.use(
    (request: express.Request, response: any, next: express.NextFunction) => {
      const beforeTime = new Date().getTime();
      const old = response.json.bind(response);
      response.json = (body) => {
        old(body);
        const afterTime = new Date().getTime();
        requestLog(request, {
          responseStatusCode: response.statusCode,
          responseData: body,
          beforeTime: beforeTime,
          afterTime: afterTime,
        });
      };
      next();
    },
  );
}

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  '/uploads',
  express.static(path.join(__dirname, '../src/', './uploads')),
);
app.use('/public', express.static(path.join(__dirname, '../src/', './public')));

app.get('/test', (request, response) => {
  return response
    .status(200)
    .json({ success: true, message: 'API is working fine' });
});

app.use('/api', router);

app.use('*', (request, response) => {
  return response.status(404).json({ success: false, error: 'No route found' });
});

sequelize
  // .authenticate()
  // .sync({ alter: true })
  .sync({ alter: false })
  .then(async () => {
    console.log('Database authenticated');
    association();
    await start();
    httpServer.listen(config.PORT, () => {
      console.log(`Server is running on port ${config.PORT}`);
    });
  })
  .catch((e) => {
    console.log('Error', e);
  });
