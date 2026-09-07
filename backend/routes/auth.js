import express from 'express'
import users from '../data/users.js';
import sessions from '../data/sessions.js';

const router = express.Router();

router.post('/signup', (req, res)=>{
  const {name, email, pass} = req.body;

  let existingUser = users.find((user)=>{
    return user.email === email;
  })
  
  if(existingUser){
    return res.status(409).json({
      message: "Email already registered"
    });
  }

  const newUser ={
    id:crypto.randomUUID(),
    name, 
    email, 
    pass
  }

  users.push(newUser);

  res.status(201).json({
    message: "Account created successfully"
  });

})

router.post('/login', (req, res)=>{
  const {email, pass} = req.body;
  const user = users.find((user) => {
    return user.email === email;
  });

  if (!user || user.pass !== pass) {
    return res.status(401).json({
      message: "Invalid email or password"
    });
  }

  const token = crypto.randomUUID();
  sessions.push({
    token,
    userId : user.id
  })

  res.json({
    message: "Login successful",
    token, 
    user : {
      id :user.id,
      name : user.name,
      email : user.email
    }
  });
});


export default router;