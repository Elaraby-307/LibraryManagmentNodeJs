const Member = require("../models/members");
const { success, fail, error } = require("../utils/response");

// ============================
// GET MY PROFILE (member only)
// ============================
exports.getMyProfile = async (req, res) => {
  try {
    const user = await Member.findById(req.user.id).select("-password");

    if (!user) return fail(res, ["User not found"], 404);

    return success(res, user);
  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// UPDATE MY PROFILE (member)
// ============================
exports.updateMyProfile = async (req, res) => {
  try {
    const allowed = ["name", "phone"];
    const updates = {};

    Object.keys(req.body).forEach((key) => {
      if (allowed.includes(key)) updates[key] = req.body[key];
    });

    const updatedUser = await Member.findByIdAndUpdate(
      req.user.id,
      updates,
      { new: true }
    ).select("-password");

    return success(res, updatedUser);
  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// ADMIN — GET ALL MEMBERS
// ============================
exports.getAllMembers = async (req, res) => {
  try {
    const members = await Member.find().select("-password");
    return success(res, members);
  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// ADMIN — GET ONE MEMBER
// ============================
exports.getMember = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id).select("-password");

    if (!member) return fail(res, ["Member not found"], 404);

    return success(res, member);
  } catch (err) {
    return error(res, err.message);
  }
};

// ============================
// ADMIN — DELETE MEMBER
// ============================
exports.deleteMember = async (req, res) => {
  try {
    const deleted = await Member.findByIdAndDelete(req.params.id);

    if (!deleted) return fail(res, ["Member not found"], 404);

    return success(res, { message: "Member deleted successfully" });
  } catch (err) {
    return error(res, err.message);
  }
};