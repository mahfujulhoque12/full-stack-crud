import React, { useEffect, useState } from "react";
import MenuCard from "../components/MenuCard";
import axios from "axios";
import { BASE_URL } from "../constants/constants";
import type { MenuType } from "../types/req.type";
import MenuForm from "../components/MenuForm";

const Menu: React.FC<MenuType> = () => {
  const [menuData, setMenuData] = useState<MenuType[]>([]);
  const [edtingMenu, setEdtingMenu] = useState<MenuType | undefined>();

  const fetchMenu = async () => {
    const res = await axios.get(`${BASE_URL}/menu`);
    setMenuData(res.data.data);
  };

  useEffect(() => {
    fetchMenu();
  }, []);
  return (
    <div>
      <MenuForm
        fetchMenu={fetchMenu}
        edtingMenu={edtingMenu}
        setEdtingMenu={setEdtingMenu}
      />
      <MenuCard
        menuData={menuData}
        setEdtingMenu={setEdtingMenu}
        fetchMenu={fetchMenu}
      />
    </div>
  );
};

export default Menu;
