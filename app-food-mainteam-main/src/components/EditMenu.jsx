import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditMenu({ menuItems, setMenuItems }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [menu, setMenu] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // ดึงข้อมูลล่าสุดจาก server ตอนเข้า edit
    useEffect(() => {
        setLoading(true);
        fetch(`http://localhost:5000/menu`)
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                const found = data.menu_items.find((item) => String(item.id) === id);
                if (found) {
                    setMenu({ ...found });
                } else {
                    setError("ไม่พบเมนู");
                }
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [id]);

    if (loading) return <div>กำลังโหลด...</div>;
    if (error) return <div className="error">{error}</div>;
    if (!menu) return null;

    const handleSave = async () => {
        try {
            setSaving(true);
            const res = await fetch(`http://localhost:5000/menu/${menu.id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(menu),
            });

            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const updatedItem = await res.json();

            // อัปเดตข้อมูลเมนูใน state ของ parent
            const updatedMenuItems = menuItems.map((item) =>
                item.id === updatedItem.id ? updatedItem : item
            );
            setMenuItems(updatedMenuItems);

            alert("บันทึกข้อมูลเรียบร้อย");
            navigate(-1);
        } catch (err) {
            alert(`เกิดข้อผิดพลาด: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="edit-page">
            <h2>แก้ไขเมนู: {menu.name}</h2>
            <label>
                ชื่อเมนู:
                <input
                    type="text"
                    value={menu.name}
                    onChange={(e) => setMenu({ ...menu, name: e.target.value })}
                />
            </label>
            <label>
                รายละเอียด:
                <textarea
                    value={menu.description}
                    onChange={(e) => setMenu({ ...menu, description: e.target.value })}
                />
            </label>
            <label>
                ราคา:
                <input
                    type="number"
                    value={menu.price}
                    onChange={(e) => setMenu({ ...menu, price: Number(e.target.value) })}
                />
            </label>
            <button className="btn-save" onClick={handleSave} disabled={saving}>
                {saving ? "กำลังบันทึก..." : "บันทึก"}
            </button>
            <button className="btn-back" onClick={() => navigate(-1)}>
                ยกเลิก
            </button>
        </div>
    );
}
