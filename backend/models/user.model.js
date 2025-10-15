import mongoose from 'mongoose';
const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required: true,
        unique: true
    },
    password:{
        type: String,
        required: true
    },
    name:{
        type:String,
        required: true
    },
    lastLogin:{
        type:Date,
        default:Date.now
    },
    isVerified:{
        type:Boolean,
        default: false
    },
    resetPasswordToken: String,//le code pour réinitialiser un mot de passe oublié
    resetPasswordExpiresAt:Date,//date d’expiration du lien de réinitialisation
    verificationToken:String, //Lien pour confirmer ton e-mail
    verificationTokenExpiresAt:Date, //date d’expiration du lien de vérification
},{timestamps:true});

export const User = mongoose.model('user',userSchema);
