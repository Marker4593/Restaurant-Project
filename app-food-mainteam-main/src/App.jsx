import { Routes, Route, Navigate } from "react-router-dom";

import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Checkout from "./pages/Checkout.jsx";
import APITest from "./pages/APITest.jsx";
import Manage from "./pages/Manage.jsx";
import EditMenu from "./components/EditMenu.jsx";
import MenuCard from "./components/MenuCard.jsx";
import Create from "./pages/Create.jsx";
import Order from "./pages/Order.jsx";

import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

export default function App() {
  const [menuItems, setMenuItems] = useState([]);
  const [cartItems, setCartItems] = useState([]); // สำหรับตะกร้า
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_URL =
    "https://f0de5f29-9d77-419c-8be9-169ccb882360.mock.pstmn.io/resterrant";

  // fetch menu items แค่ครั้งเดียว
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await axios.get(API_URL);
        setMenuItems(res.data.menu_items || []);
      } catch (err) {
        console.error(err);
        setError(
          err.response
            ? `HTTP ${err.response.status} - ${err.response.statusText}`
            : err.message
        );
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  // ฟังก์ชันเพิ่มของในตะกร้า
  const handleAddToCart = (item) => {
    setCartItems((prev) => [...prev, item]);
  };

  return (
    <div className="app">
      <Header />
      <main className="container">
        {loading && <div className="loading">กำลังโหลดเมนู...</div>}
        {error && <div className="error">เกิดข้อผิดพลาด: {error}</div>}

        {!loading && !error && (
          <>
            {/* <MenuCard
              menuItems={menuItems}
              setMenuItems={setMenuItems}
              onAdd={handleAddToCart}
            /> */}

            <Routes>
              <Route
                path="/"
                element={<Home menuItems={menuItems} setMenuItems={setMenuItems} />}
              />
              <Route path="/checkout" element={<Checkout cartItems={cartItems} />} />
              <Route
                path="/manage"
                element={<Manage menuItems={menuItems} setMenuItems={setMenuItems} />}
              />
              <Route
                path="/create"
                element={<Create menuItems={menuItems} setMenuItems={setMenuItems} />}
              />
              <Route
                path="/order"
                element={<Order menuItems={menuItems} setMenuItems={setMenuItems} />}
              />
              <Route
                path="/edit/:id"
                element={<EditMenu menuItems={menuItems} setMenuItems={setMenuItems} />}
              />
              <Route path="/api-test" element={<APITest />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </>
        )}
      </main>
      <footer className="footer">© {new Date().getFullYear()} QuickBite</footer>
    </div>
  );
}
