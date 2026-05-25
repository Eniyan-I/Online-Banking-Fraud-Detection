const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { 
        type: String, 
    },
    oldbal: {
        type: Number,
    },
    newbal: {
        type:Number,
    }
});


module.exports = mongoose.model('users', userSchema);
