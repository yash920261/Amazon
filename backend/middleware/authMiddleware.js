import jwt from 'jsonwebtoken';

async function auth(req, res, next){
  const authorization = req.headers.authorization;

  if(!authorization){
    return res.status(401).json({
      message: "Please sign in first"
    });
  }

  const token = authorization.replace('Bearer ', '');

  const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET
  );

  req.userId = decoded.userId;
  req.token = token;
  next();

}

export default auth;