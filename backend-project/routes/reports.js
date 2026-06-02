const router = require('express').Router();
const db = require('../config/db');

// period: daily | weekly | monthly ; entity: suppliers|shipments|deliveries
router.get('/:entity/:period', (req,res)=>{
  const {entity,period}=req.params;
  const map={suppliers:{t:'Supplier',d:null},shipments:{t:'Shipment',d:'shipmentDate'},deliveries:{t:'Delivery',d:'deliveryDate'}};
  const cfg=map[entity]; if(!cfg) return res.status(400).json({message:'Bad entity'});
  let where='';
  if(cfg.d){
    if(period==='daily') where=`WHERE ${cfg.d} = CURDATE()`;
    else if(period==='weekly') where=`WHERE YEARWEEK(${cfg.d},1)=YEARWEEK(CURDATE(),1)`;
    else if(period==='monthly') where=`WHERE MONTH(${cfg.d})=MONTH(CURDATE()) AND YEAR(${cfg.d})=YEAR(CURDATE())`;
  }
  db.query(`SELECT * FROM ${cfg.t} ${where}`,(e,r)=> e?res.status(500).json(e):res.json(r));
});
module.exports = router;
