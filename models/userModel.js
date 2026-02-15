const mongoose = require('mongoose')

//userSchema(name,age,email)
const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        required:true,
        min:20,
        max:100
    },
    email:{
        type:String,
        required:true
    }

},{"strict":"throw"})

//create a model for userSchema
const UserModel=mongoose.model('user',userSchema)
// here user is converted into plural and user to make as collection in the data base we created


module.exports=UserModel;