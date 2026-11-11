import mongoose from "mongoose";

const registrationSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true
    },

    tournament:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Tournament",
        required: true
    },

    status:{
        type: String,
        enum: ["Registered", "Cancelled", "Disqualified"],
        default: "Registered"
    },

    registredAt: {
        type: Date,
        default: Date.now,

    }
}, {timestamps: true});


registrationSchema.index({
    user: 1, tournament: 1
}, {unique: true});


const Registration = mongoose.model("Registration", registrationSchema);

export default Registration;