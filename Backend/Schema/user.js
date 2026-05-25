const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  user_id: {
    type: String,
    required: true,
    unique: true
  },
  bal: {
    type: Number,
    default: 0
  },
  history: [{
    from: String,
    type: { 
      type: String // 'type' is a reserved keyword in Mongoose, so we define it this way
    },
    amount: Number,
    date: String, // You could also use Date types for better querying
    time: String,
    bal: Number,
    status: String,
    prob: String,
    fraud: Number,
    is_handled: {
      type: Number,
      default: 0
    }
  }]
});

module.exports = mongoose.model('user_data', userSchema,'user_data');

