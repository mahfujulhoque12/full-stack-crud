import axios from 'axios';
import React, { useEffect, useState } from 'react'

interface Description {
  _id: string;
  des: string;
  des2: string;
}

const API = "http://localhost:5000/des";

const Des = () => {
    
const [description,setDescription]=useState<Description | null>(null)
const [form,setForm]=useState({des:"",des2:""})

const fetchDescription = async() =>{
    try {
        const res = await axios.get(API)
            setDescription(res.data[0]);
         setForm({ des: res.data[0].des, des2: res.data[0].des2 });
    } catch (error) {
              console.error(error);
    }
}
  useEffect(() => {
    fetchDescription();
  }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!description) return;

    try {
      const res = await axios.put(`${API}/${description._id}`, form);
      setDescription(res.data); // update local state
      alert("Updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Update failed!");
    }
  };

  if (!description) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-2xl shadow-md">
      <h2 className="text-xl font-bold mb-4 text-center">Edit Description</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium mb-1">Description 1</label>
          <input
            type="text"
            name="des"
            value={form.des}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>
        <div>
          <label className="block font-medium mb-1">Description 2</label>
          <input
            type="text"
            name="des2"
            value={form.des2}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-400 outline-none"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Update
        </button>
      </form>
    </div>
  )
}

export default Des