import express from "express";
import multer from "multer";
import Student from "../models/student.models.js";

const router = express.Router();

// Multer config for image upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// ✅ Create Student
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, roll } = req.body;
    const student = await Student.create({
      name,
      roll,
      image: req.file ? req.file.filename : null,
    });
    res.status(201).json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Get All Students
router.get("/", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// ✅ Get Single Student
router.get("/:id", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).json({ message: "Not found" });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Update Student
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    const { name, roll } = req.body;
    const updateData = { name, roll };
    if (req.file) updateData.image = req.file.filename;

    const student = await Student.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
    });
    res.json(student);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// ✅ Delete Student
router.delete("/:id", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
