import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateMenu({ menuItems, setMenuItems }) {
    const navigate = useNavigate();
    const [menu, setMenu] = useState({
        id: "",
        name: "",
        name_en: "",
        category_id: "",
        price: 0,
        description: "",
        image: "",
        spice_level: 0,
        is_popular: false,
        ingredients: [],
        allergens: [],
    });
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ดึงข้อมูลล่าสุดเพื่อหาลำดับ id ล่าสุด
    useEffect(() => {
        fetch("http://localhost:5000/menu")
            .then((res) => {
                if (!res.ok) throw new Error(`HTTP ${res.status}`);
                return res.json();
            })
            .then((data) => {
                const items = data.menu_items || [];
                setMenuItems(items);

                // สร้าง id ใหม่เป็นลำดับต่อจากล่าสุด
                const lastId = items.length
                    ? items[items.length - 1].id.match(/\d+$/)[0]
                    : "000";
                const newIdNum = String(Number(lastId) + 1).padStart(3, "0");
                setMenu((prev) => ({ ...prev, id: `menu_${newIdNum}` }));

                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, [setMenuItems]);

    if (loading) return <div>กำลังโหลด...</div>;
    if (error) return <div className="error">{error}</div>;

    const handleSave = async () => {
        try {
            setSaving(true);
            const res = await fetch(`http://localhost:5000/menu`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(menu),
            });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const newItem = await res.json();

            // อัปเดต state ของ parent
            setMenuItems([...menuItems, newItem]);

            alert("สร้างเมนูใหม่เรียบร้อย");
            navigate(-1);
        } catch (err) {
            alert(`เกิดข้อผิดพลาด: ${err.message}`);
        } finally {
            setSaving(false);
        }
    };

    const handleChangeArray = (field, value) => {
        setMenu({ ...menu, [field]: value.split(",").map((v) => v.trim()) });
    };

    return (
        <div className="edit-page">
            <h2>สร้างเมนูใหม่</h2>
            <label>
                ชื่อเมนู:
                <input
                    type="text"
                    value={menu.name}
                    onChange={(e) => setMenu({ ...menu, name: e.target.value })}
                />
            </label>
            <label>
                ชื่อเมนู (ภาษาอังกฤษ):
                <input
                    type="text"
                    value={menu.name_en}
                    onChange={(e) => setMenu({ ...menu, name_en: e.target.value })}
                />
            </label>
            <label>
                หมวดหมู่ (category_id):
                <input
                    type="text"
                    value={menu.category_id}
                    onChange={(e) => setMenu({ ...menu, category_id: e.target.value })}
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
            <label>
                รายละเอียด:
                <textarea
                    value={menu.description}
                    onChange={(e) => setMenu({ ...menu, description: e.target.value })}
                />
            </label>
            <label>
                URL รูปภาพ:
                <input
                    type="text"
                    value={menu.image}
                    onChange={(e) => setMenu({ ...menu, image: e.target.value })}
                />
            </label>
            <label>
                ระดับความเผ็ด:
                <input
                    type="number"
                    value={menu.spice_level}
                    onChange={(e) => setMenu({ ...menu, spice_level: Number(e.target.value) })}
                />
            </label>
            <label>
                เมนูแนะนำ:
                <input
                    type="checkbox"
                    checked={menu.is_popular}
                    onChange={(e) => setMenu({ ...menu, is_popular: e.target.checked })}
                />
            </label>
            <label>
                ส่วนผสม (คั่นด้วย , ):
                <input
                    type="text"
                    value={menu.ingredients.join(", ")}
                    onChange={(e) => handleChangeArray("ingredients", e.target.value)}
                />
            </label>
            <label>
                แพ้อาหาร (คั่นด้วย , ):
                <input
                    type="text"
                    value={menu.allergens.join(", ")}
                    onChange={(e) => handleChangeArray("allergens", e.target.value)}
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
