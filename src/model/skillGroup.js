import mongoose from "mongoose";

const { Schema } = mongoose;

const skillItemSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 1,
      maxlength: 50,
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const SkillGroupSchema = new Schema(
  {
    category: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      minlength: 2,
      maxlength: 40,
    },

    skills: {
      type: [skillItemSchema],
      default: [],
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

const SkillGroupModel =
  mongoose.models.SkillGroup ||
  mongoose.model("SkillGroup", SkillGroupSchema);

export default SkillGroupModel;