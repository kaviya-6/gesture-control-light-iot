const express = require('express');
const router = express.Router();
const LedEvent = require('../models/LedEvent');

/*
  Expected JSON body from ESP:
  { leds: [0,1], count: 2 }
*/
router.post('/update', async (req,res)=>{
  try{
    const {leds, count} = req.body;
    // save event for analytics
    const ev = new LedEvent({leds, count});
    await ev.save();
    // emit via socket.io to all connected frontends
    req.io.emit('led_update', {leds, count, timestamp: ev.createdAt});
    res.json({ok:true});
  }catch(err){ res.status(500).json({error:err.message}); }
});

// analytics quick endpoint
router.get('/analytics', async (req,res)=>{
  try{
    // last 100 events aggregated by count
    const events = await LedEvent.find().sort({createdAt:-1}).limit(200);
    res.json(events);
  }catch(err){ res.status(500).json({error:err.message}); }
});

module.exports = router;
