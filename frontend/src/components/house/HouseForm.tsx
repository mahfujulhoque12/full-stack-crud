import axios from "axios";
import React, { useEffect, useState } from "react";
import { BASE_URL } from "../../constants/constants";

interface MenuFormState {
  _id?: string;
  name: string;
  price: number;
  image: string | File | undefined | null;
}

interface Props {
  editData: MenuFormState | undefined;
  setEdidData: React.Dispatch<React.SetStateAction<MenuFormState | undefined>>;
  fetchData: () => void;
}

const HouseForm: React.FC<Props> = ({ editData, setEdidData, fetchData }) => {
  const [form, setForm] = useState<MenuFormState>({
    name: "",
    price: 0,
    image: undefined,
  });

  useEffect(() => {
    if (editData) {
      setForm({
        _id: editData._id,
        name: editData.name,
        price: editData.price,
        image: editData.image || undefined,
      });
    }
  }, [editData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : name === "price" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", form.name);
    formData.append("price", form.price.toString());
    if (form.image instanceof File) {
      formData.append("image", form.image);
    }

    try {
      if (editData && editData._id) {
        // ✅ send formData in PUT
        await axios.put(`${BASE_URL}/house/${editData._id}`, formData);
        setEdidData(undefined); // clear edit mode
      } else {
        await axios.post(`${BASE_URL}/house`, formData);
      }

      fetchData(); // ✅ refresh list after submit

      // reset form
      setForm({ name: "", price: 0, image: undefined });
    } catch (error) {
      console.error("Error saving house:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto mt-10 bg-white shadow-md rounded-2xl p-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">
        {editData ? "Update House" : "Add New House"}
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
        type="number"
        name="price"
        placeholder="Enter price"
        value={form.price}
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
        {editData ? "Update House" : "Add House"}
      </button>
    </form>
  );
};

export default HouseForm;
