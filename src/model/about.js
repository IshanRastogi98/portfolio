import mongoose from "mongoose";

const { Schema } = mongoose;

const AboutSchema = new Schema(
    {
        shortText: {
            type: String,
            required: true,
            trim: true,
            maxlength: 1000,
        },

        generatedMarkdown: {
            type: String,
            trim: true,
            default: "",
        },

        seoTitle: {
            type: String,
            trim: true,
            maxlength: 120,
        },

        seoDescription: {
            type: String,
            trim: true,
            maxlength: 180,
        },

        ogImageUrl: {
            type: String,
            trim: true,
            match: [/^https?:\/\/.+/i, "Invalid URL format"],
        },

        lastGeneratedAt: {
            type: Date,
        },
    },
    {
        timestamps: true,
    }
);

// You will enforce "only one About document" at application level
const AboutModel =
    mongoose.models.About || mongoose.model("About", AboutSchema);

export default AboutModel;
