const mongoose = require('mongoose');

const ipSchema = new mongoose.Schema({
    user_id:{ 
        type: String, 
        unique: true 
    },
    ip_address: { 
        type: String, 
        unique: true 
    },
    flags:{
        type:Number,
    }
});


module.exports = mongoose.model('fraud_ip', ipSchema);

