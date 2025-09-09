const jwt=require('../utils/generateToken');
const user=require('../models/User');

jwt();

const registerUser=async(req,res)=>{
  try{
    const {username,email,password,role}=req.body;
    const userExist=await user.findOne({email});
    if(userExist){
        return res.status(400).json({message:'User Already exists'});
    }

    const users=await user.create({username,email,password,role});
    if(users){
        res.status(201).json({ 
            _id: users._id,
            username: users.username,
            email: users.email,
            role: users.role,
            token: jwt(users._id)});
    }else{
        res.status(400).json({message:'Invalid User Data'});
    }
  }catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const loginUser=async(req,res)=>{
   try{ const {email,password}=req.body;
    const users=await user.findOne({email});
    if (users && (await users.matchPassword(password))) {
    res.json({
      _id: users._id,
      username: users.username,
      email: users.email,
      role: users.role,
      token: jwt(users._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }}catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const viewUser=async(req,res)=>{
try {
        const users = await user.find().select('-users');
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}

const deleteUser=async (req, res) => {
    try {
        const users = await user.findById(req.params.id);
        if (!users) return res.status(404).json({ message: 'User not found' });

        await users.deleteOne();
        res.status(200).json({ message: 'User successfully delete' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = { registerUser, loginUser,viewUser,deleteUser};