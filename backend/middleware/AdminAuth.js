export const AdminAuth = (req, res, next) => {
  if (!req.user) {
    return res.status(404).json({ message: "Admin must LogedIn." });
  }

  if (req.user.role !== "admin") {
    return res.status(403).json({ message: "Access denied: Admins only" });
  }
  next();
};
