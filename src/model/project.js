import mongoose from "mongoose";

const { Schema } = mongoose;

const HEX_COLOR_REGEX = /^#([0-9A-Fa-f]{6})$/;
const URL_REGEX = /^https?:\/\/.+/i;

function randomHexColor() {
    return (
        "#" +
        Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, "0")
    );
}

const ProjectSchema = new Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
            minlength: 3,
            maxlength: 80,
        },

        shortDescription: {
            type: String,
            required: true,
            trim: true,
            maxlength: 80, // a bit more room than 50 chars
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500,
        },

        technologies: {
            type: [String],
            required: true,
            validate: {
                validator: (arr) => Array.isArray(arr) && arr.length > 0,
                message: "At least one technology is required",
            },
        },

        gitRepoUrl: {
            type: String,
            required: true,
            trim: true,
            match: [URL_REGEX, "Invalid URL format"],
        },

        liveDemoUrl: {
            type: String,
            trim: true,
            match: [URL_REGEX, "Invalid URL format"],
        },

        tags: {
            type: [String],
            default: [],
        },

        colorHex: {
            type: String,
            required: true,
            trim: true,
            match: [HEX_COLOR_REGEX, "Color must be a valid hex code like #AABBCC"],
        },

        order: {
            type: Number,
            default: 0,
        },

    },
    {
        timestamps: true,
    }
);

// Auto-generate slug + default color if missing
ProjectSchema.pre("validate", function (next) {
    if (!this.colorHex) {
        this.colorHex = randomHexColor();
    }
    next();
});

const ProjectModel =
    mongoose.models.Project || mongoose.model("Project", ProjectSchema);

export default ProjectModel;
