import { useEffect, useState } from "react";
import type { MenuType } from "../types/req.type";
import axios from "axios";
import { BASE_URL } from "../constants/constants";
import HouseForm from "../components/house/HouseForm";
import HouseCard from "../components/house/HouseCard";

const House: React.FC<MenuType> = () => {
  const [data, setData] = useState<MenuType[]>([]);

  const [editData, setEdidData] = useState<MenuType | undefined>();

  const fetchData = async () => {
    const res = await axios.get(`${BASE_URL}/house`);
    setData(res.data.data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <HouseForm
        setEdidData={setEdidData}
        editData={editData}
        fetchData={fetchData}
      />
      <HouseCard data={data} fetchData={fetchData} setEdidData={setEdidData} />
    </div>
  );
};

export default House;
