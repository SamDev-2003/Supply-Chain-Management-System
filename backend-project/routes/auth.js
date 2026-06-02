const router = require('express').Router();
const db = require('../config/db');
router.post('/login',(req,res)=>{
  const {username,password}=req.body;
  db.query('SELECT * FROM Users WHERE username=? AND password=?',[username,password],(e,r)=>{
    if(e) return res.status(500).json(e);
    if(r.length===0) return res.status(401).json({message:'Invalid credentials'});
    res.json({message:'Login successful', user:{username:r[0].username}});
  });
});
module.exports = router;
