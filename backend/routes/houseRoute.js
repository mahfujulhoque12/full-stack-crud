import express, { json } from "express";
import multer from "multer";
import House from "../models/house.model.js";
const router = express.Router();

// multer image store
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// create post
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, price } = req.body;
    const house = await House.create({
      name,
      price,
      image: req.file ? req.file.filename : null,
    });
    res.status(200).json({
      success: true,
      message: "create data successfully",
      data: house,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
});

// get all data
router.get("/", async (req, res) => {
  try {
    const houses = await House.find();
    res
      .status(200)
      .json({ success: true, message: "successfully all data", data: houses });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// get a single menu
router.get("/:id", async (req, res) => {
  try {
    const house = await House.findById(req.params.id);
    if (!house) {
      return res.status(404).json({ success: false, message: "Not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "find data by id", data: house });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});

// update house

router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, price } = req.body;
    const updateData = { name, price };
    if (req.file) updateData.image = req.file.filename;
    const house = await House.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });
    res.status(200).json({
      success: true,
      message: "update data successfuylly",
      data: house,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "failed to update data",
      error: error.message,
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const deleteData = await House.findByIdAndDelete(req.params.id);
    res.json({
      uccess: true,
      message: "data delete successfully",
      data: deleteData,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: "failed to delete data",
      error: error.message,
    });
  }
});

export default router;
