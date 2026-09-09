import Session from "../models/Session.js";

export async function insertSession(session){
  let result = await Session.create(session);
  result = result.toObject();
  return result;
}

export async function getSessionByToken(token){
  let result = Session.findOne({token}).lean();
  return result;
}
export async function deleteSessionByToken(token){
  let result = Session.deleteOne({token});
  return result;
}