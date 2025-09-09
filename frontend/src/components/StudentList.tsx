import React from "react";
import axios from "axios";

const API = "http://localhost:5000/students";

interface Student {
  _id: string;
  name: string;
  roll: string;
  image?: string;
}

interface StudentListProps {
  students: Student[];
  fetchStudents: () => void;
  setEditingStudent: (student: Student | null) => void;
}

const StudentList: React.FC<StudentListProps> = ({
  students,
  fetchStudents,
  setEditingStudent,
}) => {
  const handleDelete = async (id: string) => {
    await axios.delete(`${API}/${id}`);
    fetchStudents();
  };

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">
        All Students
      </h2>

      {students.length === 0 ? (
        <p className="text-center text-gray-500">No students found.</p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {students.map((s) => (
            <li
              key={s._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition p-5 flex flex-col items-center text-center"
            >
              <img
                src={`http://localhost:5000/uploads/${s.image}`}
                alt={s.name}
                className="w-20 h-20 object-cover rounded-full border-2 border-gray-300 mb-4"
              />
              <h3 className="text-lg font-semibold text-gray-800">{s.name}</h3>
              <p className="text-gray-600 text-sm mb-4">Roll: {s.roll}</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setEditingStudent(s)}
                  className="px-4 py-1 rounded-full bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(s._id)}
                  className="px-4 py-1 rounded-full bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default StudentList;
