import React, { useState, useEffect } from "react";
import axios from "axios";

import { BASE_URL } from "../constants/constants";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import Des from "../components/Des";

// Define Student type (same as in StudentForm/StudentList)
export interface Student {
  _id?: string;
  name: string;
  roll: string;
  image?: string | null;
}

const Home: React.FC = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null); // ✅ fix type

  const fetchStudents = async () => {
    const res = await axios.get<Student[]>(`${BASE_URL}/students`);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Student CRUD App (MERN)</h1>

      <StudentForm
        fetchStudents={fetchStudents}
        editingStudent={editingStudent}
        setEditingStudent={setEditingStudent} // ✅ now types match
      />

      <StudentList
        students={students}
        fetchStudents={fetchStudents}
        setEditingStudent={setEditingStudent} // ✅ now types match
      />

      <Des/>

    </div>
  );
};

export default Home;
