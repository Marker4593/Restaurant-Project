import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function OrderList() {
    const [orders, setOrders] = useState([]);
    const [detailId, setDetailId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [editingOrder, setEditingOrder] = useState(null);
    const [saving, setSaving] = useState(false);

    const fetchOrders = () => {
        setLoading(true);
        fetch("http://localhost:5000/orders")
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                setOrders(data.orders || []);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleDelete = async (id) => {
        if (!window.confirm("คุณต้องการลบออเดอร์นี้จริงๆ หรือไม่?")) return;

        try {
            const res = await fetch(`http://localhost:5000/orders/${id}`, {
                method: "DELETE",
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            fetchOrders();
            alert("ลบข้อมูลเรียบร้อย");
        } catch (err) {
            alert(`เกิดข้อผิดพลาด: ${err.message}`);
        }
    };

    const handleEditClick = (order) => {
        setEditingOrder({ ...order }); // copy เพื่อแก้ไข
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            const res = await fetch(`http://localhost:5000/orders/${editingOrder.order_id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(editingOrder),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const updatedOrder = await res.json();

            setOrders((prev) =>
                prev.map((o) => (o.order_id === updatedOrder.order_id ? updatedOrder : o))
            );
            setEditingOrder(null);
            alert("บันทึกข้อมูลเรียบร้อย");
        } catch (err) {
            alert(`เกิดข้อผิดพลาด: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="loading">กำลังโหลดออเดอร์...</div>;
    if (error) return <div className="error">เกิดข้อผิดพลาด: {error}</div>;

    return (
        <div className="order-list">
            {orders.map((order) => (
                <div className="card" key={order.order_id}>
                    <div className="card-body">
                        <div className="card-title">
                            <h3>Order #{order.order_id}</h3>
                            <span className="price">{order.total_price.toLocaleString()} ฿</span>
                        </div>
                        <p>
                            <strong>ลูกค้า:</strong> {order.customer_name} ({order.customer_phone})
                        </p>
                        <p>
                            <strong>วันที่สั่ง:</strong> {new Date(order.order_date).toLocaleString()}
                        </p>
                        <p>
                            <strong>สถานะ:</strong> {order.status}
                        </p>

                        <button
                            className="btn-detail"
                            onClick={() =>
                                setDetailId(detailId === order.order_id ? null : order.order_id)
                            }
                        >
                            {detailId === order.order_id ? "ปิดรายละเอียด" : "ดูรายละเอียด"}
                        </button>

                        {detailId === order.order_id && (
                            <div className="card-detail">
                                <h4>รายละเอียดออเดอร์</h4>
                                <ul>
                                    {order.order_items.map((item, idx) => (
                                        <li key={idx}>
                                            {item.name} × {item.quantity} —{" "}
                                            {(item.price * item.quantity).toLocaleString()} ฿
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <button className="btn-Del" onClick={() => handleDelete(order.order_id)}>
                            ลบข้อมูล
                        </button>
                        <button className="btn-Edit" onClick={() => handleEditClick(order)}>
                            แก้ไขข้อมูล
                        </button>
                    </div>
                </div>
            ))}

            {/* Edit Modal */}
            {editingOrder && (
                <div className="edit-page">
                    <h2>แก้ไขออเดอร์: {editingOrder.order_id}</h2>
                    <label>
                        ชื่อลูกค้า:
                        <input
                            type="text"
                            value={editingOrder.customer_name}
                            onChange={(e) =>
                                setEditingOrder({ ...editingOrder, customer_name: e.target.value })
                            }
                        />
                    </label>
                    <label>
                        เบอร์โทร:
                        <input
                            type="text"
                            value={editingOrder.customer_phone}
                            onChange={(e) =>
                                setEditingOrder({ ...editingOrder, customer_phone: e.target.value })
                            }
                        />
                    </label>
                    <label>
                        สถานะ:
                        <input
                            type="text"
                            value={editingOrder.status}
                            onChange={(e) =>
                                setEditingOrder({ ...editingOrder, status: e.target.value })
                            }
                        />
                    </label>
                    <button className="btn-save" onClick={handleSave} disabled={saving}>
                        {saving ? "กำลังบันทึก..." : "บันทึก"}
                    </button>
                    <button className="btn-back" onClick={() => setEditingOrder(null)}>
                        ยกเลิก
                    </button>
                </div>
            )}
        </div>
    );
}
