import Redis from 'ioredis';

const redis = new Redis();

export const cacheMiddleware = (req, res, next) => {
  const key = req.originalUrl;
  redis.get(key, (err, data) => {
    if (err) throw err;
    if (data !== null) {
      return res.send(JSON.parse(data));
    } else {
      res.sendResponse = res.send;
      res.send = (body) => {
        redis.set(key, JSON.stringify(body), 'EX', 3600);
        res.sendResponse(body);
      };
      next();
    }
  });
};

export default redis;