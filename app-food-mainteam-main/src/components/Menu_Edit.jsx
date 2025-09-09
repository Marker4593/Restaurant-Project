import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function MenuEdit({ onAdd }) {
  const [menuItems, setMenuItems] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const allergensMap = {
    egg: "ไข่",
    milk: "นม",
    peanut: "ถั่วลิสง",
    shrimp: "กุ้ง",
    crab: "ปู",
  };

  const fetchMenu = () => {
    setLoading(true);
    fetch("http://localhost:5000/menu")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setMenuItems(data.menu_items || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchMenu();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("คุณต้องการลบเมนูนี้จริงๆ หรือไม่?")) return;

    try {
      const res = await fetch(`http://localhost:5000/menu/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      // รีเฟรช list หลังลบ
      fetchMenu();
      alert("ลบข้อมูลเรียบร้อย");
    } catch (err) {
      alert(`เกิดข้อผิดพลาด: ${err.message}`);
    }
  };

  if (loading) return <div className="loading">กำลังโหลดเมนู...</div>;
  if (error) return <div className="error">เกิดข้อผิดพลาด: {error}</div>;

  return (
    <div className="menu-list">
      {menuItems.map((item) => {
        const allergensTh = item.allergens || [];

        return (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} className="card-img" />
            <div className="card-body">
              <div className="card-title">
                <h3>{item.name}</h3>
                <span className="price">{item.price.toLocaleString()} ฿</span>
              </div>
              <p className="desc">{item.description}</p>
              <div className="meta">
                <span className="chip">เผ็ด: {item.spice_level}</span>
                {item.is_popular && <span className="chip">เมนูแนะนำ</span>}
              </div>

              <button
                className="btn-detail"
                onClick={() => setDetailId(detailId === item.id ? null : item.id)}
              >
                {detailId === item.id ? "ปิดรายละเอียด" : "ดูรายละเอียด"}
              </button>

              {detailId === item.id && (
                <div className="card-detail">
                  <h4>รายละเอียดเมนู</h4>
                  <p><strong>ID:</strong> {item.id}</p>
                  <p><strong>ชื่อ:</strong> {item.name}</p>
                  <p><strong>รายละเอียด:</strong> {item.description}</p>
                  <p><strong>ราคา:</strong> {item.price} ฿</p>
                  <p><strong>ระดับความเผ็ด:</strong> {item.spice_level}</p>
                  {item.is_popular && <p>⭐ เมนูแนะนำ</p>}
                  {allergensTh.length > 0 && (
                    <p>
                      แพ้อาหาร:{" "}
                      {allergensTh.map((a, idx) => (
                        <span key={idx} title={allergensMap[a]}>
                          {a}{" "}
                        </span>
                      ))}
                    </p>
                  )}
                </div>
              )}

              <Link to={`/edit/${item.id}`} className="btn-Edit">
                แก้ไขข้อมูล
              </Link>

              <button
                className="btn-Del"
                onClick={() => handleDelete(item.id)}
              >
                ลบข้อมูล
              </button>

              {onAdd && (
                <button className="btn" onClick={() => onAdd(item)}>
                  เพิ่มลงตะกร้า
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
