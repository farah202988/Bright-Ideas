import { User } from "../models/user.model.js";
import bcryptjs from "bcryptjs";
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js";

//SIGNUP 
export const signup = async (req, res) => {
  const { name, alias, email, password, confirmPassword } = req.body;

  try {
    // ✅ Vérification des champs obligatoires
    if (!name || !alias || !email || !password || !confirmPassword) {
      throw new Error("All fields are required");
    }

    // ✅ Validation de l'email (structure générale standard)
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
      throw new Error("Email invalide. Format attendu : exemple@domaine.com");
    }

    // ✅ Validation du mot de passe (>=8 caractères, majuscule, minuscule, chiffre)
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!passwordRegex.test(password)) {
      throw new Error("Le mot de passe doit contenir au moins 8 caractères, une majuscule, une minuscule et un chiffre");
    }

    // ✅ Vérification confirmPassword
    if (password !== confirmPassword) {
      throw new Error("Le mot de passe et la confirmation ne correspondent pas");
    }

    // ✅ Vérifier si l'utilisateur existe déjà
    const userAlreadyExists = await User.findOne({ email });
    if (userAlreadyExists) {
      return res.status(400).json({ success: false, message: "User already exists" });
    }

    // ✅ Hash du mot de passe
    const hashedPassword = await bcryptjs.hash(password, 10);

    // ✅ Génération du token de vérification
    const verificationToken = Math.floor(100000 + Math.random() * 900000).toString();

    const user = new User({
      name,
      alias,
      email,
      password: hashedPassword,
      verificationToken,
      verificationTokenExpiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24h
    });

    await user.save();

    // ✅ Création du cookie JWT
    generateTokenAndSetCookie(res, user._id);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

//LOGIN 
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      throw new Error("All fields are required");
    }

    // Vérifier si l'utilisateur existe
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    // Vérifier le mot de passe
    const isPasswordValid = await bcryptjs.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: "Invalid credentials" });
    }

    // Générer JWT et cookie
    generateTokenAndSetCookie(res, user._id);

    res.status(200).json({
      success: true,
      message: "Login successful",
      user: {
        ...user._doc,
        password: undefined,
      },
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};


// LOGOUT
export const logout = (req, res) => {
  res.clearCookie("token"); // Supprime le cookie JWT
  res.status(200).json({ success: true, message: "Logged out successfully" });
};
