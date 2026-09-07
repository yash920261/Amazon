import sessions from "../data/sessions.js";

function auth(req, res, next){
  const authorization = req.headers.authorization;

  if(!authorization){
    return res.status(401).json({
      message: "Please sign in first"
    });
  }

  const token = authorization.replace('Bearer ', '');

  const session = sessions.find((session)=>{
    return session.token === token;
  })

  if(!session){
    return res.status(401).json({
      message: "Invalid session"
    });
  }

  req.userId = session.userId;

  next();

}

export default auth;