import User from "../models/User.js";


export async function getUserByEmail(email){
  const result = await User.findOne({email}).lean();
  return result;
}
export async function insertUser(user){
  let result = await User.create(user);
  result = result.toObject();
  return result;
}