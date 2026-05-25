const exp = require('express')
const mongoose= require ('mongoose')
const cors=require('cors')
const IPModel = require('./Schema/ip.js'); 
const userModel= require('./Schema/users.js')
const user_model= require('./Schema/user.js')
const login_model=require('./Schema/login.js')

const app=exp()
app.use(cors())
app.use(exp.json())

mongoose.connect('mongodb://localhost/banking')
.then(()=>console.log('DB Connected'))
.catch((error)=>
    console.log(`error : ${error}`)
)

app.post('/login',async(req,res)=>{
    try{
        const {id,password}=await req.body
        login_model.findOne({user_id:id}).lean()
        .then(user=>{
            if(user){
                if(user.password==password){
                    res.json('Success')
                }else{
                    res.json('The password is incorrect')
                }
            }
            else{
                res.json('The input is incorrect')
            }
        })
    }catch(error){
        res.status(400).json({ error: error})
    }
}
)

app.get('/api/user/:id',async (req,res)=>{
    try{
        const id=req.params.id
        const items=await user_model.find({user_id:id})
        res.status(200).json(items);
    }catch(error){
        res.status(400).json({ message: "Error fetching items", error: error})
    }
})

app.get('/api/ip/:id',async(req,res)=>{
    try{
        const id=req.params.id
        const items=await IPModel.findOne({user_id:id})
        res.status(200).json(items.flags);
    }catch(error){
        res.status(400).json({ message: "Error fetching items", error: error})
    }
})

app.patch('/api/approve/:id',async (req,res)=>{
     try{
        const id=req.params.id
        const sender = req.body.send_id
        const amount = req.body.amount
        const time = req.body.time

        const updateitem= await  user_model.updateOne(
            { 
                user_id:id,
                'history.from': sender,
                'history.amount': amount,
                'history.time': time
            },
            { 
                $set: { 
                    "history.$.status":"Success",
                    "history.$.is_handled": 1 ,
                },
                $inc: { 
                    "bal":amount,
                    "history.$.bal": amount } 
            }
        )
        res.status(200).json(updateitem);
    }catch(error){
        res.status(400).json({ message: "Error fetching items", error: error})
    }
})
app.post('/api/transfer/:id',async (req,res)=>{
    try {
        const sender =req.params.id;
        const id = req.body.receiver_id;
        const amt=Number(req.body.amount);  
        const note = req.body.type;


        const sender_detail = await user_model.findOne({user_id:sender})
        const receiver_detail = await user_model.findOne({user_id:id})

        const features = {
                    type: TRANSFER,
                    amount: amt,
                    oldbalanceOrg: sender_detail.bal,
                    newbalanceOrig: sender_detail.bal-amt,
                    oldbalanceDest: receiver_detail.bal,
                    newbalanceDest: receiver_detail.bal+amt
                };
                console.log(features.type)
        
        const response = await fetch('http://localhost:5000/predict', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(features),
        });

        if (!response.ok) {
            throw new Error(`Python Bridge Error: ${response.statusText}`);
        }

        const  data= await response.json();
        console.log(data)
        if (data.is_fraud===1){
            console.log('ip address is :',req.ip)
            const ip_address =req.ip
            const existingIP = await IPModel.findOne({ ip_address });
            if (!existingIP) {
                const newip = new IPModel({user_id : sender, ip_address , flags:0 });
                await newip.save();
            }
        }


        const result = await user_model.updateOne(
            { user_id: id },
            { 
                $push: { 
                    history: { 
                        $each: [{
                            from: sender,
                            type: note,
                            amount: amt,
                            date: new Date().toLocaleDateString(),
                            time: new Date().toLocaleTimeString(),
                            bal: data.is_fraud==1?receiver_detail.bal:receiver_detail.bal+amt,
                            status: data.is_fraud==1?"Pending":"Success",
                            prob:  Math.round(data.fraud_probability * 100) / 100,
                            fraud: data.is_fraud==1?1:0,
                            is_handled: 0
                        }], 
                        $position: 0 
                    } 
                } 
            }
        );
        const sender_result = await user_model.updateOne(
            { user_id:sender},
            { 
                $push: { 
                    history: { 
                        $each: [{
                            from: sender,
                            type: note,
                            amount: -amt,
                            date: new Date().toLocaleDateString(),
                            time:new Date().toLocaleTimeString(),
                            bal: sender_detail.bal-amt,
                            status: data.is_fraud==1?"Pending":"Success",
                            prob:"-",
                            fraud: 0,
                            is_handled: 1
                        }], 
                        $position: 0
                    } 
                } 
            }
        );
        const updaterecbal= await user_model.updateOne(
            { user_id: id },
            { $inc: { bal:data.is_fraud==1?0:amt } }
        )
        const updatesenderbal= await user_model.updateOne(
            { user_id:sender },
            { $inc: { bal: -amt } }
        )
    res.status(200).send({
        message: "Fraud check complete",
        isFraud: data.is_fraud,
        probability: data.probability
        });
    } catch (error) {
        res.status(400).json({ message: "Error adding history", error: error.message });
    }
}
)

app.patch('/api/flag_user/:id',async (req,res)=>{
    try{
        const id=req.params.id
        const sender = req.body.send_id
        const amount = req.body.amount
        const time = req.body.time

        const updateitem= await  user_model.updateOne(
            { 
                user_id:id,
                'history.from': sender,
                'history.amount': amount,
                'history.time': time
            },
            { 
                $set: { 
                    "history.$.is_handled": 1 ,
                    "history.$.status":"Blocked",
                }
            }
        )
        const updatesender= await  user_model.updateOne(
            { 
                user_id:sender,
                'history.from': id,
                'history.amount': -amount,
                'history.time': time
            },
            { 
                $set: { 
                    "history.$.status":"Failed",
                },
                $inc:{
                    bal:amount,
                    "history.$.bal":amount
                }
            }
        )
        const flagitem= await  IPModel.updateOne(
            {
                user_id:sender
            },
            {
                 $inc: { flags:1 }
            }
        )
        res.status(200).json(updateitem);
    }catch(error){
        res.status(400).json({ message: "Error fetching items", error: error})
    }
})

app.listen(3000, '0.0.0.0',()=>{
    console.log('server is  running')
})