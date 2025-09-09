import React, { useState, useEffect,  } from "react";
import axios from "axios";

const API = "http://localhost:5000/students";

interface Student {
  _id?: string;
  name: string;
  roll: string;
  image?: string | File | null;
}

interface StudentFormProps {
  fetchStudents: () => void;
  editingStudent: Student | null;
  setEditingStudent: (student: Student | null) => void;
}

const StudentForm: React.FC<StudentFormProps> = ({
  fetchStudents,
  editingStudent,
  setEditingStudent,
}) => {
  const [form, setForm] = useState<Student>({ name: "", roll: "", image: null });

  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name,
        roll: editingStudent.roll,
        image: null, // reset image input when editing
      });
    }
  }, [editingStudent]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("roll", form.roll);
    if (form.image instanceof File) {
      formData.append("image", form.image);
    }

    if (editingStudent && editingStudent._id) {
      await axios.put(`${API}/${editingStudent._id}`, formData);
      setEditingStudent(null);
    } else {
      await axios.post(API, formData);
    }

    setForm({ name: "", roll: "", image: null });
    fetchStudents();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto mt-10 bg-white shadow-md rounded-2xl p-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">
        {editingStudent ? "Update Student" : "Add New Student"}
      </h2>

      <input
        type="text"
        name="name"
        placeholder="Enter name"
        value={form.name}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />

      <input
        type="text"
        name="roll"
        placeholder="Enter roll"
        value={form.roll}
        onChange={handleChange}
        required
        className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
      />

      <input
        type="file"
        name="image"
        onChange={handleChange}
        className="w-full text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-blue-50 file:text-blue-600 hover:file:bg-blue-100 cursor-pointer"
      />

      <button
        type="submit"
        className="w-full bg-blue-500 text-white font-medium py-2 rounded-lg hover:bg-blue-600 transition"
      >
        {editingStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
};

export default StudentForm;
