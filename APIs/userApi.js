const exp = require('express')
const userApp= exp.Router();
const expressAsyncHandler = require('express-async-handler')
const UserModel=require('../models/userModel')
//add body parser middle ware
userApp.use(exp.json())




//user api
userApp.get("/users",expressAsyncHandler(async(req,res)=>{
//getting users from usermodel(we can get by using find function)
//here as we know find method returns cursor we no need to convert it into array or string mongoose autoomatically converts and send response

    let usersList=await  UserModel.find()
    res.send({message:"All users",payload:usersList})
}))


userApp.post("/user",expressAsyncHandler(async(req,res)=>{
    //get new user object
    const newUser=req.body;
    //create document for new user
    const userDocument=new UserModel(newUser)
    //console.log(userDocument)
    //save to db
    let dbRes=await userDocument.save()
    console.log(dbRes)
    //send res
    res.send({message:"new user created"})
}))


userApp.put("/user",expressAsyncHandler(async(req,res)=>{
    //get modified user from req
    const modifiedUser=req.body;
    //here we use findoneandupdate because it automatically updates the information and displays
    // let updatedDocument = await UserModel.findOneAndUpdate(
    //     {name:modifiedUser.name},
    //     {$set:{...modifiedUser}},
    //     {returnOriginal:false})
    //we use findbyidandupdate as it is easy to write and takes less steps
   let updatedDocument = await UserModel.findByIdAndUpdate(modifiedUser._id,
        {$set:{...modifiedUser}},
        {returnOriginal:false})

    
    //send res
    res.send({message:"updated user",payload:updatedDocument})
}))




userApp.delete('/user/:name',expressAsyncHandler(async(req,res)=>{
    const nameOfUrl=req.params.name;

   let deletedUser = await UserModel.findOneAndDelete({name:nameOfUrl})

    
    //send res
    res.send({message:" user removed",payload:deletedUser})
}))

//export userApi
module.exports= userApp;
