import { useEffect, useState } from "react";

export default function MenuCard() {
  const [menuItems, setMenuItems] = useState([]);
  const [detailId, setDetailId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // สำหรับ modal เพิ่มลงตะกร้า
  const [modalItem, setModalItem] = useState(null);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [saving, setSaving] = useState(false);

  const allergensMap = {
    egg: "ไข่",
    milk: "นม",
    peanut: "ถั่วลิสง",
    shrimp: "กุ้ง",
    crab: "ปู",
  };

  useEffect(() => {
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
  }, []);

  const handleAddOrder = async () => {
    if (!customerName || !customerPhone || quantity < 1) {
      alert("กรุณากรอกข้อมูลให้ครบและจำนวนมากกว่า 0");
      return;
    }

    const newOrder = {
      customer_name: customerName,
      customer_phone: customerPhone,
      order_items: [
        {
          id: modalItem.id,
          name: modalItem.name,
          price: modalItem.price,
          quantity: quantity,
        },
      ],
      total_price: modalItem.price * quantity,
      status: "รอการยืนยัน",
    };

    try {
      setSaving(true);
      const res = await fetch("http://localhost:5000/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newOrder),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const savedOrder = await res.json();
      alert(`เพิ่ม Order สำเร็จ: ${savedOrder.order_id}`);
      setModalItem(null);
      setCustomerName("");
      setCustomerPhone("");
      setQuantity(1);
    } catch (err) {
      alert(`เกิดข้อผิดพลาด: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading">กำลังโหลดเมนู...</div>;
  if (error) return <div className="error">เกิดข้อผิดพลาด: {error}</div>;

  return (
    <div className="menu-list">
      {menuItems.map((item) => (
        <div className="card" key={item.id}>
          <img src={item.image} alt={item.name} className="card-img" />
          <div className="card-body">
            <div className="card-title">
              <h3>{item.name}</h3>
              <span className="price">{item.price.toLocaleString()} ฿</span>
            </div>
            <p className="desc">{item.description}</p>

            <button
              className="btn-detail"
              onClick={() => setDetailId(detailId === item.id ? null : item.id)}
            >
              {detailId === item.id ? "ปิดรายละเอียด" : "ดูรายละเอียด"}
            </button>

            {detailId === item.id && (
              <div className="card-detail">
                <h4>รายละเอียดเมนู</h4>
                <p><strong>ราคา:</strong> {item.price} ฿</p>
                <p><strong>ระดับความเผ็ด:</strong> {item.spice_level}</p>
                {item.allergens?.length > 0 && (
                  <p>
                    แพ้อาหาร:{" "}
                    {item.allergens.map((a, idx) => (
                      <span key={idx} title={allergensMap[a]}>{a} </span>
                    ))}
                  </p>
                )}
              </div>
            )}

            <button className="btn" onClick={() => setModalItem(item)}>
              เพิ่มลงตะกร้า
            </button>
          </div>
        </div>
      ))}

      {/* Modal */}
      {modalItem && (
        <div className="modal">
          <div className="modal-content">
            <h2>เพิ่มลง Order: {modalItem.name}</h2>
            <label>
              ชื่อลูกค้า:
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
            </label>
            <label>
              เบอร์โทร:
              <input
                type="text"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
              />
            </label>
            <label>
              จำนวน:
              <input
                type="number"
                min="1"
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
              />
            </label>
            <button onClick={handleAddOrder} disabled={saving}>
              {saving ? "กำลังบันทึก..." : "บันทึก Order"}
            </button>
            <button onClick={() => setModalItem(null)}>ยกเลิก</button>
          </div>
        </div>
      )}
    </div>
  );
}