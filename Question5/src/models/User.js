import bcryptjs from "bcryptjs";
import mongoose from "mongoose";

//creating mongo schema
export const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
);

//Hashing the password before saving to database
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcryptjs.hash(this.password, 10);
});

//creating model User from schema
const User = mongoose.model("User", userSchema);

export default User;
