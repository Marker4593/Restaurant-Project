import { useState } from "react";
import {
  getRestaurants,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} from "../api";

export default function CrudPanel() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleGet = async () => {
    try {
      const data = await getRestaurants();
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePost = async () => {
    try {
      const newItem = {
        restaurant_info: {
          name: "ร้านใหม่",
          description: "สร้างด้วย POST",
        },
      };
      const data = await createRestaurant(newItem);
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handlePut = async () => {
    try {
      const updated = {
        restaurant_info: { name: "ชื่อที่แก้ไขแล้ว", description: "แก้ไขข้อมูล" },
      };
      const data = await updateRestaurant("123", updated); // id = 123
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async () => {
    try {
      const data = await deleteRestaurant("123"); // id = 123
      setResult(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2>API Sandbox CRUD</h2>
      <button onClick={handleGet}>GET</button>
      <button onClick={handlePost}>POST</button>
      <button onClick={handlePut}>PUT</button>
      <button onClick={handleDelete}>DELETE</button>

      {error && <p style={{ color: "red" }}>Error: {error}</p>}
      {result && (
        <pre style={{ background: "#eee", padding: "1rem" }}>
          {JSON.stringify(result, null, 2)}
        </pre>
      )}
    </div>
  );
}
