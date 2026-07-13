import User from "../model/user.js";
import bcrypt from "bcrypt";
import { json } from "express";
import jsonwebtoken from "jsonwebtoken";




const getUser = async (req, res) => {
    try {
        const user = await User.find()

        if (!user) {
            return res.status(404).json({
                message: "data not found",
                success: false
            })
        }
        res.status(200).json({
            success: true,
            user
        })
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server error", error
        })

    }
}



const updateUser = async (req,res)=>{
    try {
        const {title,content,role, password} = req.body
        let {userID} = req.params

        if(!userID){
            return res.status(404).json({
                success:false,
                message:"user ID not found for update"
            })
        }
        let user = await User.findById(userID)

        if(!user){
            return res.status(404).json({
                messsage:"user not found ...", 
                success:false
            })
        }

        let updateUser=user



        if(title){
            updateUser= await User.findByIdAndUpdate(userID,{title},{new:true})
        }

        if(content){
            updateUser= await User.findByIdAndUpdate(userID,{content},{new:true})
        }

        

        res.status(200).json({
            message:"data updated successfully...",
            updateUser,
            success:true
        })

        


    } catch (error) {
        res.status(500).json({
            message:"failed to update data , internal server error",
            message:false
        })
        
    }
}

const deleteUser = async (req,res)=>{
    try {
        const {userID}=req.params

        let deletedUser = await User.findByIdAndDelete(userID)

        res.status(200).json({
            success:true,
            message:"user deleted successfully...",
            deleteUser
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:'failed to delete user'
        })
    }
}




const signup = async (req,res)=>{
    try {
        const {title , content, password , role}= req.body
        
        if (!title || !content || !password || !role){
            return req.status(404).json({
                message:"data not found for user creation....",
                success:false
            })
        }
        

        let extinguishUser = await User.findOne({title})

        if (extinguishUser){
            return res.status(409).json({
                message:"User already Exists with this Email...",
                success:false
            })
        }

        let hashpaswword;

        try {
            hashpaswword= await bcrypt.hash(password , 10)
        } catch (error) {
            return res.status(400).json({
                success:false,
                message:"did not hash pass..."
            })
        }






        let userr = User.create({title , content ,role, password : hashpaswword})

        res.status(400).json({
            success:true,
            message:"user created successfully...",
            userr
        })






    } catch (error) {
        res.status(500).json({
            message:"servor error",error,
            success:false
        })
    }
}

const login = async (req,res)=>{
    try {
        const {title,password}=req.body

        if (!title || !password){
            return res.status(404).json({
                success:false,
                messsage : 'data not found for logiin ...'
            })
        }

        let user = await User.findOne({title})

        if (!user){
            return res.status(404).json({
                success:false,
                message:'user not fouund by this email  ID ...'
            })
        }


        if (await bcrypt.compare(password, user.password)){
            let token = jsonwebtoken.sign({userid:user._id},'studentKey',{expiresIn:'3d'})


            res.cookie("token",token, {maxAge:3*24*60*60*1000})
            .status(200).json({
                success:true,
                token,
                message:'user created successfully...'

            })

        }else{
            return res.status(401).json({
                message:'Invalid Password ...',
                success:false
            })
        }




    } catch (error) {
        console.log(error)
        res.status(500).json({
            success:false,
            message:"failed to login... "
        })
    }
}



export {  getUser , updateUser , deleteUser,signup,login}