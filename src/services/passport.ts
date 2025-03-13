import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import { Strategy as AnonymousStrategy } from 'passport-anonymous';
import config from '../config/config';
import SuperAdmin from '../models/superAdmin';
import passport = require('passport');
import { Socket } from 'socket.io';
import Domain from '../models/domain';
import Admin from '../models/admin';
import User from '../models/user';

const opts = {
  jwt: {
    jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
    secretOrKey: config.JWT_SECRET,
  },
};

export default {
  initialize: () => {
    passport.use('anonymous', new AnonymousStrategy());

    passport.use(
      'superAdmin',
      new JwtStrategy(opts.jwt, (jwtPayload, done) => {
        SuperAdmin.findOne({
          where: {
            id: jwtPayload,
            status: ['ACTIVE'],
          },
          attributes: { exclude: ['password'] },
        })
          .then((u: any) => {
            if (u) {
              u = u.toJSON();
              u.isSuperAdmin = true;
              done(null, u);
            } else done(null, false);
          })
          .catch((e) => {
            console.log(e);
            done(e, false);
          });
      }),
    );

    passport.use(
      'domain',
      new JwtStrategy(opts.jwt, (jwtPayload, done) => {
        Domain.findOne({
          where: {
            id: jwtPayload,
            status: ['ACTIVE'],
          },
          attributes: { exclude: ['password'] },
        })
          .then((u: any) => {
            if (u) {
              u = u.toJSON();
              u.isSuperAdmin = true;
              done(null, u);
            } else done(null, false);
          })
          .catch((e) => {
            console.log(e);
            done(e, false);
          });
      }),
    );

    passport.use(
      'admin',
      new JwtStrategy(opts.jwt, (jwtPayload, done) => {
        Admin.findOne({
          where: {
            id: jwtPayload,
            status: ['ACTIVE'],
          },
          attributes: { exclude: ['password'] },
        })
          .then((u: any) => {
            if (u) {
              u = u.toJSON();
              u.isSuperAdmin = true;
              done(null, u);
            } else done(null, false);
          })
          .catch((e) => {
            console.log(e);
            done(e, false);
          });
      }),
    );
    passport.use(
      'user',
      new JwtStrategy(opts.jwt, (jwtPayload, done) => {
        User.findOne({
          where: {
            id: jwtPayload,
            status: ['ACTIVE'],
          },
          attributes: { exclude: ['password'] },
        })
          .then((u: any) => {
            if (u) {
              u = u.toJSON();
              u.isSuperAdmin = true;
              done(null, u);
            } else done(null, false);
          })
          .catch((e) => {
            console.log(e);
            done(e, false);
          });
      }),
    );
  },
  pass: () => {
    return passport;
  },
};

export const authenticateSocket = (strategy: string) => {
  return (socket: Socket, next: any) => {
    const token = socket.handshake.query?.token;
    const ownerId = socket.handshake.query?.ownerId;
    if (!token) {
      return next(new Error('Authentication error: Token missing'));
    }
    if (strategy == 'employee') {
      if (!ownerId) {
        return next(new Error('Authentication error: ownerId missing'));
      }
    }
  };
};
