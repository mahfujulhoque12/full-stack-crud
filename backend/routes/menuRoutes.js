import express from "express";
import multer from "multer";
import Menu from "../models/menu.models.js";
const router = express.Router();

// multer for image
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

// create studed

router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, price } = req.body;
    const menu = await Menu.create({
      name,
      price,
      image: req.file ? req.file.filename : null,
    });
    res
      .status(200)
      .json({ success: true, message: "create data successfully", data: menu });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
});

// get all data
router.get("/", async (req, res) => {
  const menus = await Menu.find();
  res.json({ success: true, message: "fetch all data", data: menus });
});

// get a single menu
router.get("/:id", async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) {
      return res.status(404).json({ success: false, message: "not found" });
    }
    res.json({ success: true, message: "find single data", data: menu });
  } catch (error) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// update menu
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, price } = req.body;
    const updateMenu = { name, price };

    if (req.file) updateMenu.image = req.file.filename;

    const menu = await Menu.findByIdAndUpdate(req.params.id, updateMenu, {
      new: true,
    });

    res.json({ success: true, message: "update successfylly", data: menu });
  } catch (error) {
    res
      .status(400)
      .json({
        success: false,
        message: "failed to update data",
        error: error.message,
      });
  }
});

// delete data
router.delete("/:id", async (req, res) => {
  try {
    const deleteData = await Menu.findByIdAndDelete(req.params.id);
    res.json({
      success: true,
      message: "data delete successfully",
      data: deleteData,
    });
  } catch (error) {
    res
      .status(400)
      .json({
        success: false,
        message: "failed to delete data",
        error: error.message,
      });
  }
});

export default router;
