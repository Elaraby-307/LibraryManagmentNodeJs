const jwt = require("jsonwebtoken");
const Member = require("../models/members");
const { fail, error } = require("../utils/response");

/**
 * authenticate
 * - يتأكد إن Authorization header موجود (Bearer token)
 * - يتحقق من الـ token ويرجع بيانات المستخدم في req.user
 */
exports.authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return fail(res, ["Authentication token missing"], 401);
    }

    const token = authHeader.split(" ")[1];

    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return fail(res, ["Invalid or expired token"], 401);
    }

    // جلب المستخدم من الداتا بيز (اختياري لكن مفيد لو احتجت بيانات كاملة)
    const user = await Member.findById(decoded.id).select("-password");
    if (!user) {
      return fail(res, ["User not found"], 401);
    }

    // attach user to request
    req.user = {
      id: user._id.toString(),
      role: user.role,
      name: user.name,
      email: user.email,
    };

    next();
  } catch (err) {
    return error(res, err.message, 500);
  }
};

/**
 * authorizeRoles(...roles)
 * - يرد ميدلوير يتحقّق إن دور المستخدم من المدرجين
 * - استخدام مرن لأي روت يحتاج صلاحيات مختلفة
 *
 * مثال: authorizeRoles("admin"), authorizeRoles("admin","librarian")
 */
exports.authorizeRoles = (...roles) => {
  return (req, res, next) => {
    try {
      if (!req.user) return fail(res, ["Not authenticated"], 401);

      if (!roles.includes(req.user.role)) {
        return fail(res, ["Forbidden: insufficient permissions"], 403);
      }

      next();
    } catch (err) {
      return error(res, err.message, 500);
    }
  };
};

/**
 * isAdmin
 * - اختصار لميدلوير خاص بالـ admin
 */
exports.isAdmin = [this.authenticate, this.authorizeRoles("admin")];