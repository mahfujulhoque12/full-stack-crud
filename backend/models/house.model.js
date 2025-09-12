import mongoose from "mongoose";

const houseSchem = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  price: { type: Number, required: true },
  image: { type: String },
});

export default mongoose.model("House", houseSchem);
