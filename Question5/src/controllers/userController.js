import User from "../models/User.js";

//get all user data
export const getAllUsers = async (req, res) => {
  try {
    const user = await User.find();
    return res.status(200).json(user);
  } catch (error) {
    console.error("Error in getAllUsers", error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

//create a user
export const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ msg: "User already exists" });
    }

    const user = await User.create({ name, email, password });
    return res.status(201).json(user);
  } catch (error) {
    console.error("Error in createUser", error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

//get a single user by id
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ msg: "User not found" });
    return res.status(200).json(user);
  } catch (error) {
    console.error("Error in getUserById", error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

//update a user
export const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!user) return res.status(404).json({ msg: "User not found" });
    return res.status(200).json(user);
  } catch (error) {
    console.error("Error in updateUser", error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};

//delete a user
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ msg: "User not found" });
    return res.status(200).json({ msg: "User deleted successfully" });
  } catch (error) {
    console.error("Error in deleteUser", error);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};
