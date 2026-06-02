const router = require('express').Router();
const db = require('../config/db');

router.get('/', (req,res)=> db.query('SELECT * FROM Delivery',(e,r)=> e?res.status(500).json(e):res.json(r)));
router.post('/', (req,res)=>{
  const {deliveryCode,deliveryDate,quantityDelivered,deliveryStatus,shipmentNumber}=req.body;
  db.query('INSERT INTO Delivery VALUES (?,?,?,?,?)',[deliveryCode,deliveryDate,quantityDelivered,deliveryStatus,shipmentNumber],
    (e)=> e?res.status(500).json(e):res.json({message:'Delivery added'}));
});
router.put('/:id', (req,res)=>{
  const {deliveryDate,quantityDelivered,deliveryStatus,shipmentNumber}=req.body;
  db.query('UPDATE Delivery SET deliveryDate=?,quantityDelivered=?,deliveryStatus=?,shipmentNumber=? WHERE deliveryCode=?',
    [deliveryDate,quantityDelivered,deliveryStatus,shipmentNumber,req.params.id],
    (e)=> e?res.status(500).json(e):res.json({message:'Updated'}));
});
router.delete('/:id', (req,res)=>{
  db.query('DELETE FROM Delivery WHERE deliveryCode=?',[req.params.id],
    (e)=> e?res.status(500).json(e):res.json({message:'Deleted'}));
});
module.exports = router;
