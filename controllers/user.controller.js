import User from "../models/User.js";

// ======================================================
// 1) CREATE USER
// ======================================================

export const signUp = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    // check email exists
    const isExist = await User.findOne({
      where: { email },
    });

    if (isExist) {
      return res.status(400).json({
        message: "Email already exists.",
      });
    }

    // build + save
    const user = User.build({
      name,
      email,
      password,
      role,
    });

    await user.save();

    res.status(201).json({
      message: "User added successfully.",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 2) CREATE OR UPDATE USER
// ======================================================

export const createOrUpdateUser = async (req, res) => {
  try {
    const { id } = req.params;

    await User.upsert(
      {
        id,
        ...req.body,
      },

      {
        validate: false,
      },
    );

    res.json({
      message: "User created or updated successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 3) GET USER BY EMAIL
// ======================================================

export const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.query;

    const user = await User.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({
        message: "no user found",
      });
    }

    res.json({
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ======================================================
// 4) GET USER BY ID WITHOUT ROLE
// ======================================================

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    const user = await User.findByPk(id, {
      attributes: {
        exclude: ["role"],
      },
    });

    if (!user) {
      return res.status(404).json({
        message: "no user found",
      });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
