import React, { useEffect, useState } from "react";
import type { MenuType } from "../types/req.type";
import axios from "axios";
import { BASE_URL } from "../constants/constants";

interface MenuFormProps {
  fetchMenu: () => Promise<void>;
  edtingMenu: MenuType | undefined;
  setEdtingMenu: React.Dispatch<React.SetStateAction<MenuType | undefined>>;
}
interface MenuFormState {
  _id?: string;
  name: string;
  price: number;
  image: string | File | undefined | null;
}

const MenuForm: React.FC<MenuFormProps> = ({
  fetchMenu,
  edtingMenu,
  setEdtingMenu,
}) => {
  const [form, setForm] = useState<MenuFormState>({
    name: "",
    price: 0,
    image: undefined,
  });

  useEffect(() => {
    if (edtingMenu) {
      setForm({
        name: edtingMenu.name,
        price: edtingMenu.price,
        image: edtingMenu.image || undefined,
      });
    }
  }, [edtingMenu]);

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
    formData.append("price", form.price.toString()); // Convert number to string

    if (form.image instanceof File) {
      formData.append("image", form.image);
    }

    if (edtingMenu && edtingMenu._id) {
      await axios.put(`${BASE_URL}/menu/${edtingMenu._id}`, formData);
      setEdtingMenu(null);
    } else {
      await axios.post(`${BASE_URL}/menu`, formData);
    }
  };
  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto mt-10 bg-white shadow-md rounded-2xl p-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">
        {edtingMenu ? "Update Menu" : "Add New Menu"}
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
        name="price"
        placeholder="Enter roll"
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
        {edtingMenu ? "Update Menu" : "Add Menu"}
      </button>
    </form>
  );
};

export default MenuForm;
