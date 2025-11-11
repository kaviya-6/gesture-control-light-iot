const mongoose = require('mongoose');
const LedEvent = new mongoose.Schema({
  leds: [Number], // indexes of LEDs ON e.g. [0,1]
  count: Number,
  createdAt: { type: Date, default: Date.now }
});
module.exports = mongoose.model('LedEvent', LedEvent);
