import bcrypt from "bcryptjs";
import User from "../model/user.model.js";
import generatetoken from "../config/token.js";
let newUser;

export const signup = async (req, res) => {
  try {
    let { name, password, email, userName } = req.body;
    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "user already exist" });
    }

    const hashpassword = await bcrypt.hash(password, 10);
    newUser = await User.create({
      name,
      email,
      password: hashpassword,
      userName,
    });

    console.log(newUser);
  } catch (error) {
    res.status(400).json({ message: `error ocuured as ${error}` });
  }

  try {
    let token = generatetoken(newUser._id);
    console.log(token);
    console.log("token is generate sussefully");
    //
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(201).json({ message: "user created" });
  } catch (error) {
    console.log("error in token generate");
  }
};

export const login = async (req, res) => {
  let { email, password } = req.body;
  let existingUser = await User.findOne({ email });
  if (!existingUser) {
    return res.status(400).json({ message: "user do not exist signup first" });
  }
  let checkpass = await bcrypt.compare(password, existingUser.password);
  console.log(checkpass);
  if (!checkpass) {
    return res.status(400).json({ message: "Incorrect Password " });
  }

  try {
    let token = generatetoken(existingUser._id);
    console.log(token);
    console.log("token is generate sussefully");
    //
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    return res.status(200).json({message:"login sussesfull"});
  } catch (error) {
    res.status(400).json({ message: "error in login " });
  }
};

export const logout = async (req, res) => {
  try {
   await res.clearCookie("token");
    return res.status(200).json({ message: "logout sussesfully" });
  } catch (error) {
    return res.status(400).json({ message: "error in logout " });
  }
};
