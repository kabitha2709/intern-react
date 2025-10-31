import mongoose from "mongoose";

const componentSchema = new mongoose.Schema({
  header: {
    title: { type: String, default: "My Website" },
    image: { type: String, default: "" },
  },
  navbar: [
    {
      label: { type: String },
      url: { type: String },
    },
  ],
  footer: {
    email: { type: String },
    phone: { type: String },
    address: { type: String },
  },
});

export default mongoose.model("Component", componentSchema);
