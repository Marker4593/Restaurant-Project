import { useEffect, useState } from "react";
import { fetchItems, fetchItem, createItem, updateItem, deleteItem } from "../services/api.js";

export default function APITest() {
  const [items, setItems] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [form, setForm] = useState({ name: "", price: 0 });

  const API_URL =
    "https://f0de5f29-9d77-419c-8be9-169ccb882360.mock.pstmn.io/resterrant";
  
  // const loadItems = async () => {
  //   try {
  //     const data = await fetchItems();

  //     // เช็คว่าข้อมูลเป็น array หรือไม่
  //     if (Array.isArray(data)) {
  //       setItems(data);
  //     } else if (data && Array.isArray(data.items)) {
  //       // ถ้า API คืน { items: [...] }
  //       setItems(data.items);
  //     } else {
  //       // ถ้าไม่ใช่ array เลย ให้ set เป็น array ว่าง
  //       setItems([]);
  //     }

  //   } catch (err) {
  //     alert(err.message);
  //   }
  // };

  const handleGetDetail = async () => {
    if (!selectedId) return alert("กรอก ID ก่อน");
    try {
      const data = await fetchItem(selectedId);
      alert(JSON.stringify(data, null, 2));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleCreate = async () => {
    try {
      const data = await createItem(form);
      alert("สร้างสำเร็จ! " + JSON.stringify(data, null, 2));
      loadItems();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleUpdate = async () => {
    if (!selectedId) return alert("กรอก ID ก่อน");
    try {
      const data = await updateItem(selectedId, form);
      alert("อัปเดตสำเร็จ! " + JSON.stringify(data, null, 2));
      loadItems();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDelete = async () => {
    if (!selectedId) return alert("กรอก ID ก่อน");
    if (!confirm("คุณแน่ใจว่าจะลบ ID " + selectedId + "?")) return;
    try {
      await deleteItem(selectedId);
      alert("ลบสำเร็จ!");
      loadItems();
    } catch (err) {
      alert(err.message);
    }
  };
// const handleGetIds = async () => {
//   try {
//     const data = await fetchItems();

//     // ถ้า response เป็น object เช่น {items:[...]} ให้ดึงออกมา
//     const list = Array.isArray(data) ? data : data.items || [];
//     const ids = list.map(item => item.id);

//     alert("IDs: " + ids.join(", ")); // โชว์ใน alert
//   } catch (err) {
//     alert(err.message);
//   }
// };

 const loadItems = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await axios.get(API_URL);
      // ถ้า API คืน object ให้ดูว่า res.data.menu_items หรือ res.data ต้องแปลงให้เป็น array
      const arr = Array.isArray(res.data) ? res.data : res.data.menu_items;
      setItems(arr || []);
    } catch (err) {
      setError("โหลดข้อมูลล้มเหลว");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadItems(); }, []);



  return (
    <div className="api-test">
      {/* <h1>API Sandbox Test</h1> */}

      {/* <div className="api-form">
        <label>ID: <input value={selectedId} onChange={e => setSelectedId(item.id)} /> clic</label>
        <label>ชื่อ: <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} /></label>
        <label>ราคา: <input type="number" value={form.price} onChange={e => setForm({...form, price: Number(e.target.value)})} /></label>
       

      </div> */}

      <div className="api-buttons">
        {/* <button onClick={loadItems}>GET List</button>
        <button onClick={handleGetDetail}>GET Detail</button>
        <button onClick={handleCreate}>POST Create</button>
        <button onClick={handleUpdate}>PUT Update</button>
        <button onClick={handleDelete}>DELETE</button> */}
        {/* <button   onClick={() => setSelectedId(item.id)}>GET IDs</button> */}
        
      </div>

      <div className="api-list">
        <h3>รายการปัจจุบัน:</h3>
        <ul>
          {Array.isArray(items) && items.length > 0 ? (
            items.map((i) => (
              <li key={i.id}>{i.id} — {i.name} ({i.price} ฿)</li>
            ))
          ) : (
            <li>ไม่มีรายการ</li>
          )}
        </ul>
      </div>
    </div>
  );
}
