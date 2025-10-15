import { user } from '../models/user.model.js';

import bcryptjs from 'bcryptjs';

import {generateVerificationCode} from '../utils/generateTokenAndSetCookie.js'
export const signup = async (req, res)=>{
    //Récupérer les données
    const {email,password,name} =req.body;
    //Vérifier les champs
    try{
        if(!email|| !password || !name){
            throw new Error("All fields are required");
        }
        //Vérifier si l’utilisateur existe déjà
        const userAlreadyExists = await User.findOne({email});
        console.log("userAlreadyExists",userAlredyExists);
        if (userAlreadyExists) {
            return res.status(400).json({success:false,message:"user already exists"});
        }

        //Hasher le mot de passe
        const hashedPassword = await bcryptjs.hash(password,10);

        //un code à 6 chiffres envoyé à l’utilisateur par email pour confirmer son inscription
        const verificationToken = Math.floor(100000+Math.random()*90000).toString()

        //Créer l’utilisateur
        const user = new user({
            email,
            password:hashedPassword,
            name,
            verificationToken,
            verificationTokenExpiresAT: Date.now() +24 *60 *60 *1000 //24hours
        })

        await user.save();

        gnerateTokenAndSetCookie(res,user._id);

        res.status(201).json({
            success: true,
            message:"user created successfully",
            user:{
                ...user._doc,    
                password:undefined,
            },
        });
    //Gérer les erreurs
    }catch (error){
        res.status(400).json({success:false,message:error.message});

    }
};

export const login = async (req, res)=>{
    res.send("login route");
};

export const signout = async (req, res)=>{
    res.send("signout route");
};