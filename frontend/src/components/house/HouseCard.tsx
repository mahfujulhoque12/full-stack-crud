import React from "react";
import { BASE_URL } from "../../constants/constants";
import axios from "axios";

interface House {
  _id: string;
  name: string;
  price: number;
  image?: string | null;
}

interface Props {
  data: House[];
}

const HouseCard: React.FC<Props> = ({ data, setEdidData, fetchData }) => {
  const handleDelete = async (id: string) => {
    axios.delete(`${BASE_URL}/house/${id}`);
    fetchData();
  };
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {data.map((d) => (
        <div
          key={d._id}
          className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300"
        >
          <img
            src={`http://localhost:5000/uploads/${d.image}`}
            alt={d.name}
            className="w-full h-48 object-cover"
          />
          <div className="p-4 flex flex-col justify-between h-40">
            <div>
              <h2 className="text-lg font-semibold text-gray-800">{d.name}</h2>
              <p className="text-gray-600">Price: ${d.price}</p>
            </div>
            <div className="flex gap-3 mt-4">
              <button
                onClick={() => setEdidData(d)}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(d._id)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HouseCard;
