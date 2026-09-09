import { getSessionByToken } from "../controllers/sessionController.js";
async function auth(req, res, next){
  const authorization = req.headers.authorization;

  if(!authorization){
    return res.status(401).json({
      message: "Please sign in first"
    });
  }

  const token = authorization.replace('Bearer ', '');

  const session = await getSessionByToken(token);

  if(!session){
    return res.status(401).json({
      message: "Invalid session"
    });
  }

  req.userId = session.userId;
  req.token = token;
  next();

}

export default auth;