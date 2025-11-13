
const jwt = require("jsonwebtoken");
const User = require("../models/User");


exports.registerAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;



    const exists = await User.findOne({ email });


    if (exists) return res.status(400).json({ message: "Email already registered" });
    const user = await User.create({ email, password, role: "admin" });
    res.status(201).json({ id: user._id, email: user.email, role: user.role });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {

      return res.status(401).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "7d" });
    res.json({ token, user: { id: user._id, email: user.email, role: user.role

     } });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
