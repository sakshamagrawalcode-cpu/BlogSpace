import bcrypt from 'bcrypt';
import validator from 'validator';
import dotenv from 'dotenv';
import User from '../models/user.js';

dotenv.config();

const validatelogin = async (req, res, next) => {
try {const user = await User.findOne({ username: req.body.email });
if(!user){
    console.log('username email');
    const user = await User.findOne({ email: req.body.email });
       
}
if(!user){
    throw new Error("invalid cradensials")
    console.log("user not exest ")
}
 var isPasswordvalid =await bcrypt.compare(req.body.password, user.password);
if(!isPasswordvalid){
 throw new Error('invalid cradensials');
 console.log("invalid password");
}
  next();
}
  catch(err){
    res.send(err.message);
  }
};


const validsingup = async (req, res, next) => {
  try {
    const { email, username, floating_password, repeat_password, name } = req.body;

    if (!validator.isEmail(email)) {
      throw new Error('Invalid email address');
    }

    if (!validator.isAlphanumeric(username)) {
      throw new Error('Username must contain only letters and numbers');
    }

    if (!validator.isLength(username, { min: 3, max: 20 })) {
      throw new Error('Username must be 3-20 characters long');
    }

    if (validator.isEmpty(name.trim())) {
      throw new Error('Name cannot be empty');
    }

    if (!validator.isStrongPassword(floating_password)) {
      throw new Error('Password is not strong enough');
    }

    if (floating_password !== repeat_password) {
      throw new Error('Passwords do not match');
    }
     const hashedPassword = await bcrypt.hash(floating_password, 12);
    
        const newUser = await User.create({
          email,
          username,
          password: hashedPassword,
          name,
        });
        req.userId=newUser._id;
    next();
  } catch (err) {
    res.status(400).send(err.message);
  }
};
const valadatetocken= async (res,req, next)=>{
try {

    const { token } = req.cookies;

    if (!token) {
        throw new Error("Authentication token not found");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const id = decoded.userId;

    const user = await User.findById(id);

    if (!user) {
        throw new Error("User not found");
    }

    next();

} catch (err) {
    res.redirect('/login');
}
}

export { validatelogin, validsingup, valadatetocken };
