const mongoose = require('mongoose')

const validator = require('validator')

const bcrypt = require("bcryptjs")

const jwt = require('jsonwebtoken')

const crypto = require('crypto')

const userSchema = new mongoose.Schema({
	name : {
		type: String,
		required: [true, "please enter your name"],
		maxlength: [30, "Name cannot exceed 30"]
	},
	email: {
		type: String,
		required: [true, "please enter email"],
		unique: true,
		lowercase: true,
		validate:[validator.isEmail, "Enter valid email"]
	},
	password:{
		type: String,
		required: [true, "Enter password"],
		minlength: 6,
		select: false,

	},
	passwordConfirm:{
		type: String,
		require: [true, "Confirm password"],
		validate: {
			validator: function(e1) {
				return e1 === this.password
			},
			message: "Passwords are not same"
		}
	},
	phoneNumber:{
		type: String,
		required: true,
		match:[/^[0-9]{10}$/, "Enter valid phone number"]
	},
	role: {
		type: String,
		enum: ["user", "admin"],
		default: "user"
	},
	avatar: {
		public_id: String,
		url : String
	},
	passwordChangeAt: Date,
	passwordResetToken:String,
	passwordResetExpire: Date


},
{timestamps: true}
);

userSchema.pre("save", async function() {
	if(!this.isModified("password")) return;

	this.password = await bcrypt.hash(this.password, 12),
	this.passwordConfirm = 	undefined

})

userSchema.methods.correctPassword = async function (
	candidatePassword, userPassword

){
	return await bcrypt.compare(candidatePassword, userPassword)
}

userSchema.methods.changePasswordAfter = function(JWTTimestamp){
	if(this.passwordChangedAt){
		const changedTimestamp = parseInt(
			this.passwordChangedAt.getTime()/1000, 10
		)
		return JWTTimestamp < changedTimestamp
	}
	return false;
}

userSchema.methods.getJWTToken= function() {
	return jwt.sign(
		{id:this._id},
		process.env.JWT_SECRET,
		{expiresIn: process.env.JWT_EXPIRES}
	)
}

module.exports = mongoose.model("User", userSchema);