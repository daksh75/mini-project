import mongoose from "mongoose";

async function connectDb(){
    try {
        await mongoose.connect('mongodb://localhost:27017')
        console.log('database connected successfully...')
        
    } catch (error) {
        console.log('failed to connect Database',error)
        process.exit(1)
        
    }
}
// connectDb()

export default connectDb