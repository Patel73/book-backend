
import User from '../model/user_model.js';
import bcrypt from 'bcryptjs';

export const signup = async (req, res) =>{
    try {
        const {fullname, email, password}=req.body
        const user = await User.findOne({email})
        if (user) {
            return res.status(400).json({message:"user already exits"})
        }

        const hashPassword = await bcrypt.hash(password, 10);
        const creatUser =  new User ({
           fullname:fullname,
           email:email,
           password:hashPassword
        })
        await creatUser.save()
        res.status(201).json({message:"user created succesfully", user:{
            id : creatUser.id,
            fullname :creatUser.fullname,
            email:creatUser.email
        }})
    } catch (error) {
        console.log("Error : " + error.message )
        res.status(500).json({message:"Internal server error"})
    }
}


export const login = async(req, res)=>{
    try {
        const {email, password} = req.body
        const user = await User.findOne({email})
        const isMatch = await bcrypt.compare(password, user.password)
        if(!user || !isMatch){
            return res.status(400).json({message:"invalid username or password"})
        }else{
            res.status(200).json({message:"login successful", user:{
                id : user.id,
                fullname : user.fullname,
                email : user.email
            }
            })
        }
    } catch (error) {
        console.log("Error : " + error.message)
        return res.status(500).json({message:"internal server error"})
    }
}