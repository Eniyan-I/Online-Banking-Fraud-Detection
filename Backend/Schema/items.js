const mongoose= require ('mongoose')

const itemSchema = new mongoose.Schema(
    {
        content:{
            type:String,
            require:true
        },
        checked:{
            type:Boolean,
            default:false
        }
    }
)

const Items=mongoose.model('Items',itemSchema)
