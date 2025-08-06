import { User } from "../models/users.models.js";

export const isAdmin = async (req, res, next) => {
  try {
    const { id } = req.user;
    const { role } = await User.findById(id, { role: 1 });
    if (role !== "admin") {
      return res.status(401).json({ message: "Unauthorized ta machi admin" });
    }
    next();
  } catch (error) {
    res.status(401).json({
      message: "Unauthorized",
    });
  }
};
