const Member = require("../models/members");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { success, fail, error } = require("../utils/response");

// ========== REGISTER ==========
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone } = req.body;

    const existingUser = await Member.findOne({ email });
    if (existingUser) {
      return fail(res, ["Email already registered"], 400);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const member = await Member.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: "member",
    });

    return success(
      res,
      {
        id: member._id,
        name: member.name,
        email: member.email,
      },
      201
    );
  } catch (err) {
    return error(res, err.message);
  }
};

// ========== LOGIN ==========
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const member = await Member.findOne({ email });
    if (!member) return fail(res, ["Invalid email or password"], 400);

    const isMatch = await bcrypt.compare(password, member.password);
    if (!isMatch) return fail(res, ["Invalid email or password"], 400);

    const token = jwt.sign(
      { id: member._id, role: member.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return success(res, {
      token,
      user: {
        id: member._id,
        name: member.name,
        email: member.email,
        role: member.role,
      },
    });
  } catch (err) {
    return error(res, err.message);
    }
};