import mongoose from "mongoose";

const AdminSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
    },

    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        minlength: 6,
        maxlength: 20,
        match: [/^[a-z0-9._-]+$/, "Username can contain a-z, 0-9, ., _, -"],
    },

    // Store ONLY bcrypt hash here, not raw password
    password: {
        type: String,
        required: true,
        minlength: 60, // bcrypt hash length is 60 chars
    },
    verifyCode: {
        type: String,
        required: [true, "Code is required"],
    },
    verifyCodeExpiry: {
        type: Date,
        required: [true, "Code Expiry is required"],
    },
    isVerified: {
        type: Boolean,
        default: false, // e.g. email verified
    },

    isApproved: {
        type: Boolean,
        default: false, // approved by master admin
    },

    // exactly one admin should have isMaster = true (enforced in app logic)
    isMaster: {
        type: Boolean,
        default: false,
    },

    lastLoginAt: {
        type: Date,
    },

    loginAttempts: {
        type: Number,
        default: 0,
    },
},
    {
        timestamps: true,
    }
);

const AdminModel =
    mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

export default AdminModel;
;