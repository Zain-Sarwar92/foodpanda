import jwt from "jsonwebtoken";
const generateTokenAndSetCookie = (user, res) => {
  const token = jwt.sign(
    { userId: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN }
  );

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000, // 1 day
    sameSite: "Strict",
    secure: process.env.NODE_ENV === "production",
  });

  return token;
};
export default generateTokenAndSetCookie;
