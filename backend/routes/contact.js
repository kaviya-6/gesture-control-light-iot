const express = require('express');
const router = express.Router();
const ContactMessage = require('../models/ContactMessage');

router.post('/', async (req,res)=>{
  try{
    const {name,email,message} = req.body;
    const msg = new ContactMessage({name,email,message});
    await msg.save();
    res.json({ok:true, msg:'Saved'});
  }catch(err){ res.status(500).json({error:err.message}); }
});

module.exports = router;
