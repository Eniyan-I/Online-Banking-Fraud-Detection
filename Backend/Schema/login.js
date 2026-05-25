const mongoose= require ('mongoose')

const loginSchema = new mongoose.Schema(
    {
        user_id:String,
        password:Number
    }
)


module.exports = mongoose.models.users || mongoose.model('users',loginSchema);

