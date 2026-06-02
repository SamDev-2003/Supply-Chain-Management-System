const router = require('express').Router();
const db = require('../config/db');

router.get('/', (req,res)=> db.query('SELECT * FROM Shipment',(e,r)=> e?res.status(500).json(e):res.json(r)));
router.post('/', (req,res)=>{
  const {shipmentNumber,shipmentDate,shipmentStatus,destination,supplierCode}=req.body;
  db.query('INSERT INTO Shipment VALUES (?,?,?,?,?)',[shipmentNumber,shipmentDate,shipmentStatus,destination,supplierCode],
    (e)=> e?res.status(500).json(e):res.json({message:'Shipment added'}));
});
router.put('/:id', (req,res)=>{
  const {shipmentDate,shipmentStatus,destination,supplierCode}=req.body;
  db.query('UPDATE Shipment SET shipmentDate=?,shipmentStatus=?,destination=?,supplierCode=? WHERE shipmentNumber=?',
    [shipmentDate,shipmentStatus,destination,supplierCode,req.params.id],
    (e)=> e?res.status(500).json(e):res.json({message:'Updated'}));
});
router.delete('/:id', (req,res)=>{
  db.query('DELETE FROM Shipment WHERE shipmentNumber=?',[req.params.id],
    (e)=> e?res.status(500).json(e):res.json({message:'Deleted'}));
});
module.exports = router;
