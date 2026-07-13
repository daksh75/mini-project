import mongoose from 'mongoose'

const user = new mongoose.Schema({
    title:{
        type:String,
        require:true,
    },
    content:{
        type:String,
        require:true
    },
    role:{
        type:String,
        enum:['Admin','Student','Teacher']
    },
    password:{
        type:String,
        require:true
    }
})

const User = mongoose.model('User' , user )

export default User