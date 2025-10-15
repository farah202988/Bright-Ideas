// Import du module jsonwebtoken pour créer et signer les tokens JWT
import jwt from "jsonwebtoken";

// Fonction qui génère un token JWT et le stocke dans un cookie sécurisé
export const generateTokenAndSetCookie = (res, userId) => {
    
    // 1️⃣ Création du token JWT :
    // - On stocke le userId de l'utilisateur dans le token
    // - On le signe avec la clé secrète JWT_SECRET (définie dans le fichier .env)
    // - On définit une durée d’expiration de 7 jours
    const token = jwt.sign({ userId }, process.env.JWT_SECRET, {
        expiresIn: "7d", // le token expirera après 7 jours
    });

    // 2️⃣ On envoie le token au client sous forme de cookie
    res.cookie("token", token, {
        // Le cookie ne peut pas être accédé par le JavaScript du navigateur
        // → Protection contre les attaques XSS
        httpOnly: true,

        // Le cookie ne sera transmis que via HTTPS en production
        // (plus sécurisé pour éviter les interceptions)
        secure: process.env.NODE_ENV === "production", 

        // Le cookie ne sera pas envoyé depuis d'autres sites
        // → Protection contre les attaques CSRF
        sameSite: "strict",

        // Durée de validité du cookie : 7 jours (en millisecondes)
        maxAge: 7 * 24 * 60 * 60 * 1000, 
    });
};
