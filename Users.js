
const mongoose = require("mongoose");




const UserSchema = new mongoose.Schema({
        username: {
                type: String,
                required: true,
                unique: true,
                trim: true,
                minlength: 3,
                maxlength: 30
        },email: {
                type: String,
                required: true,
                unique: true,
                trim: true,
                lowercase: true
        },password: {
                type: String,
                required: true,
                minlength: 6
        }
        },{
        timestamps: true
});

UserSchema.pre("save",async function(next) {
        if (!this.isModified("password"))return next();});

UserSchema.methods.comparePassword = async function(candidatePassword) {
        console.log(this.password,candidatePassword)
         if(candidatePassword==this.password){
                return true
         }
        return false

};


module.exports = mongoose.model("User",UserSchema);
