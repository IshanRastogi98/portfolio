import mongoose from "mongoose";

const { Schema } = mongoose;

const additionalLinkSchema = new Schema(
    {
        url: {
            type: String,
            required: true,
            trim: true,
            match: [/^https?:\/\/.+/i, "Invalid URL format"],
        },
        platformName: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
            maxlength: 30,
        },
    },
    { _id: false }
);

const MasterAccountSchema = new Schema(
    {
        adminId: {
            type: Schema.Types.ObjectId,
            ref: "Admin",
            required: true,
            unique: true, // one master profile per admin
        },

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
            trim: true,
            lowercase: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
        },

        contact: {
            type: String,
            trim: true,
            // adjust regex to your expected phone format
            match: [/^[0-9+()\-\s]{7,20}$/, "Invalid contact number"],
        },

        username: {
            type: String,
            trim: true,
            minlength: 3,
            maxlength: 30,
        },

        instaUrl: {
            type: String,
            trim: true,
            match: [/^https?:\/\/.+/i, "Invalid URL format"],
        },

        linkedInUrl: {
            type: String,
            trim: true,
            match: [/^https?:\/\/.+/i, "Invalid URL format"],
        },

        githubUrl: {
            type: String,
            trim: true,
            match: [/^https?:\/\/.+/i, "Invalid URL format"],
        },

        additionalLinks: {
            type: [additionalLinkSchema],
            default: [],
        },

        defaultOgImageUrl: {
            type: String,
            trim: true,
            match: [/^https?:\/\/.+/i, "Invalid URL format"],
        },
    },
    {
        timestamps: true,
    }
);

const MasterAccountModel =
    mongoose.models.MasterAccount ||
    mongoose.model("MasterAccount", MasterAccountSchema);

export default MasterAccountModel;
