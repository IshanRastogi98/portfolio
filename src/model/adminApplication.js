import mongoose from "mongoose";

const { Schema } = mongoose;

const AdminApplicationSchema = new Schema(
    {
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
            lowercase: true,
            trim: true,
            match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
        },

        username: {
            type: String,
            required: true,
            lowercase: true,
            trim: true,
            minlength: 6,
            maxlength: 20,
            match: [/^[a-z0-9._-]+$/, "Username can contain a-z, 0-9, ., _, -"],
        },


        status: {
            type: String,
            enum: ["PENDING", "APPROVED", "REJECTED"],
            default: "PENDING",
        },

        approvedAt: {
            type: Date,
        },

        linkedAdminId: {
            type: Schema.Types.ObjectId,
            ref: "Admin",
        },
    },
    {
        timestamps: true,
    }
);

// Optional index to quickly query pending apps
AdminApplicationSchema.index({ status: 1, email: 1 });

const AdminApplicationModel =
    mongoose.models.AdminApplication ||
    mongoose.model("AdminApplication", AdminApplicationSchema);

export default AdminApplicationModel;
