const router = require('express').Router();
const db = require('../config/db');

router.get('/', (req,res)=> db.query('SELECT * FROM Supplier',(e,r)=> e?res.status(500).json(e):res.json(r)));
router.post('/', (req,res)=>{
  const {supplierCode,supplierName,telephone,address,email}=req.body;
  db.query('INSERT INTO Supplier VALUES (?,?,?,?,?)',[supplierCode,supplierName,telephone,address,email],
    (e)=> e?res.status(500).json(e):res.json({message:'Supplier added'}));
});
module.exports = router;
