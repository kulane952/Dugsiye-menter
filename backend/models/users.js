// import mongoose from "mongoose";
// import bcrypt from "bcrypt";

// const userSchema = new mongoose.Schema({
//   name: String,

//   email: {
//     type: String,
//     unique: true,
//     required: true,
//   },

//   password: {
//     type: String,
//     required: true,
//   },

//   role: {
//     type: String,
//     enum: ["user", "admin"],
//     default: "user",
//   },

//   profileImage: {
//     type: String,
//     default: "",
//   },

//   isActive: {
//     type: Boolean,
//     default: true,
//   },
// });

// // Hash password
// // userSchema.pre('save', async function (next) {

// //     if (!this.isModified('password')) return next();

// //     const salt = await bcrypt.genSalt(10);

// //     this.password = await bcrypt.hash(this.password, salt);

// //     next();

// // });

// userSchema.pre("save", async function () {
//   if (!this.isModified("password")) return;

//   const salt = await bcrypt.genSalt(10);

//   this.password = await bcrypt.hash(this.password, salt);
// });

// // Compare password
// userSchema.methods.comparePassword = async function (inputPassword) {
//   return bcrypt.compare(inputPassword, this.password);
// };

// const User = mongoose.model("User", userSchema);

// export default User;




import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    unique: true,
    required: true,
  },

  password: {
    type: String,
    required: true,
  },

  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user",
  },

  profileImage: {
    type: String,
    default: function () {
      return `https://ui-avatars.com/api/?name=${encodeURIComponent(this.name || "User")}`;
    },
  },

  isActive: {
    type: Boolean,
    default: true,
  },

});


// Hash password
userSchema.pre("save", async function () {

  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);

  this.password = await bcrypt.hash(this.password, salt);

});


// Compare password
userSchema.methods.comparePassword = async function (inputPassword) {

  return bcrypt.compare(inputPassword, this.password);

};


const User = mongoose.model("User", userSchema);

export default User;
