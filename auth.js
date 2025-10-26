const express = require("express");
const User =require("../models/Users");
const router = express.Router();




router.use(express.urlencoded({ extended: true }));


router.get("/",(req,res)=>{
        res.send("hello node")
})
router.post("/register",async(req,res)=>{
        try{
                const {username,email,password} = req.body;
                console.log(username,email,password);

                if(!username || !email || !password){
                        res.status(400).json({
                                success : false,
                                msg : "invalid input"
                        })
                }

                if(password.length < 8){
                        return res.status(400).json({
                                success: false,
                                message: 'Password must be at least 6 characters long'
                        });
                }

                const existingUser = await User.findOne({
                        $or :[{email},{username}]
                });
                if (existingUser){
                        res.status(400).json({
                                success : false,
                                msg : "user already exsits"
                        })
                };
                const user = new User({
                        username,
                        email,
                        password
                });
                await user.save();
                res.status(201).json({
                        success : true,
                        msg : "user registered seccuessfuly",
                        user : {
                                id : user._id,
                                username : user.username,
                                email : user.email
                        }
                })

        }catch(error){
                console.error("registration error",error);
                res.status(500).json({
                        success : false,
                        msg : "server error"
                })
        }
        console.log(req.body)
});
router.post("/login",async(req,res)=>{
        try{
                const {email,password} = req.body
                if (!email || !password){
                        return res.status(400).json({
                                success : false,
                                msg : "invalid inputs"
                        })
                }
                const user =await User.findOne({email})
                if(!user){
                        return res.status(400).json({
                                success : false,
                                msg : "user is not defined"
                        })
                }
                const isPwdValid = await user.comparePassword(password);
                console.log(password,isPwdValid)
                if (!isPwdValid){
                        return res.status(401).json({
                                success : false,
                                msg :"password invalid"
                        })
                }
                res.json({
                        success : true,
                        msg : "login successfuly",
                        user :{
                                id : user._id,
                                username : user.username,
                                email : user.email
                        }
                })
        }catch(err){console.error(err)}
})
module.exports = router;
