import { useState } from "react";
import { useCart } from "../contexts/CartContext.jsx";

export default function Checkout() {
  const { items, total, clear } = useCart();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  const placeOrder = () => {
    if (!items.length) return alert("ตะกร้าว่าง");
    if (!form.name || !form.phone || !form.address) {
      return alert("กรอกชื่อ, เบอร์, ที่อยู่ ให้ครบครับ");
    }
    const order = {
      id: "ORD" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      items,
      total,
      customer: form,
      createdAt: new Date().toISOString(),
      status: "received",
    };
    // บันทึกเป็น mock history
    const old = JSON.parse(localStorage.getItem("orders") || "[]");
    localStorage.setItem("orders", JSON.stringify([order, ...old]));
    clear();
    alert(`สั่งซื้อสำเร็จ! เลขที่ออเดอร์: ${order.id}`);
    window.location.href = "/";
  };

  return (
    <div className="checkout">
      <h1>Checkout</h1>
      <div className="checkout-grid">
        <div className="checkout-left">
          <h3>ข้อมูลการจัดส่ง</h3>
          <label>
            ชื่อ-นามสกุล
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="สมชาย ใจดี"
            />
          </label>
          <label>
            เบอร์โทร
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              placeholder="08x-xxx-xxxx"
            />
          </label>
          <label>
            ที่อยู่จัดส่ง
            <textarea
              rows={4}
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              placeholder="123/45 ถนน..."
            />
          </label>
          <label>
            หมายเหตุ (ถ้ามี)
            <input
              value={form.note}
              onChange={(e) => setForm({ ...form, note: e.target.value })}
              placeholder="ไม่ใส่ผงชูรส, เผ็ดน้อย"
            />
          </label>
        </div>

        <div className="checkout-right">
          <h3>สรุปคำสั่งซื้อ</h3>
          {!items.length ? (
            <div className="empty">ยังไม่มีสินค้าในตะกร้า</div>
          ) : (
            <>
              <ul className="summary">
                {items.map((i) => (
                  <li key={i.id}>
                    <span>
                      {i.name} × {i.qty}
                    </span>
                    <span>{(i.price * i.qty).toLocaleString()} ฿</span>
                  </li>
                ))}
              </ul>
              <div className="summary total">
                <span>ยอดรวม</span>
                <span>{total.toLocaleString()} ฿</span>
              </div>
              <button className="btn wide" onClick={placeOrder}>
                ยืนยันสั่งซื้อ
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
