import React from 'react'
import type { MenuType } from '../types/req.type'
import axios from 'axios';
import { BASE_URL } from '../constants/constants';

interface MenuCardProps {
  menuData?: MenuType[] | undefined;
   fetchMenu:()=>void;
  setEdtingMenu: React.Dispatch<React.SetStateAction<MenuType | undefined>>;
}

const MenuCard: React.FC<MenuCardProps> = ({ menuData,fetchMenu,setEdtingMenu }) => {
  const handleDelete =async (id:string) =>{
    axios.delete(`${BASE_URL}/menu/${id}`)
    fetchMenu()
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6">
      {menuData?.map((data, index) => (
        <div
          key={index}
          className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition duration-300 hover:scale-105"
        >
          {data.image && (
            <img
              src={`http://localhost:5000/uploads/${data.image}`}
              alt={data.name}
              className="w-full h-48 object-cover"
            />
          )}
          <div className="p-4">
            <h3 className="text-lg font-semibold text-gray-800">{data.name}</h3>
            <p className="text-gray-600 mt-2">${data.price.toFixed(2)}</p>
             <div className="flex gap-3">
                <button
                  onClick={() => setEdtingMenu(data)}
                  className="px-4 py-1 rounded-full bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(data._id)}
                  className="px-4 py-1 rounded-full bg-red-500 text-white text-sm font-medium hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default MenuCard
