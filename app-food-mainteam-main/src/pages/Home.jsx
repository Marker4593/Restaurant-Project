import data from "../data/menu.json";
import { useMemo, useState } from "react";
import CategoryTabs from "../components/CategoryTabs.jsx";
import MenuCard from "../components/MenuCard.jsx";
import Cart from "../components/Cart.jsx";
import { useCart } from "../contexts/CartContext.jsx";

export default function Home() {
  const { addItem } = useCart();
  const categories = data.categories;
  const menu = data.menu_items;
  const spiceLevels = data.spice_levels || {};
  const allergensMap = data.allergen_info || {};

  const [selectedCat, setSelectedCat] = useState(null);
  const [search, setSearch] = useState("");
  const [spice, setSpice] = useState(""); // "", "0".."4"
  

  const filtered = useMemo(() => {
    return menu.filter((m) => {
      const byCat = selectedCat ? m.category_id === selectedCat : true;
      const byText =
        search.trim() === ""
          ? true
          : (m.name + " " + (m.name_en || "") + " " + (m.description || ""))
              .toLowerCase()
              .includes(search.toLowerCase());
      const bySpice = spice === "" ? true : String(m.spice_level) === String(spice);
      return byCat && byText && bySpice;
    });
  }, [menu, selectedCat, search, spice]);

  return (
    <div className="grid">
  <section className="left">
    {/* Header ร้าน */}
    <div className="shop-header card">
      <h1 className="title">{data.restaurant_info.name}</h1>
      <p className="muted">{data.restaurant_info.description}</p>
      <p className="muted small">
        เปิดทำการ: จ-พฤ 08:00-22:00, ศ-ส 08:00-23:00, อา 08:00-22:00
      </p>
    </div>

    {/* Toolbar */}
    <div className="toolbar">
      <CategoryTabs
        categories={categories}
        selectedId={selectedCat}
        onSelect={setSelectedCat}
      />
      <div className="filters">
        <input
          className="search"
          placeholder="ค้นหาเมนู..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          value={spice}
          onChange={(e) => setSpice(e.target.value)}
          className="select"
        >
          <option value="">เผ็ดทั้งหมด</option>
          {Object.keys(spiceLevels).map((k) => (
            <option key={k} value={k}>
              ระดับ {k} — {spiceLevels[k]}
            </option>
          ))}
        </select>
      </div>
    </div>

    {/* Cards */}
  <div className="cards menu-list">
  {filtered.map((item) => (
    <MenuCard key={item.id} {...item} />
  ))}
  {filtered.length === 0 && (
    <div className="empty">
      ไม่พบเมนูที่ตรงกับเงื่อนไขการค้นหา/กรอง
    </div>
  )}
</div>
  </section>

  {/* ตะกร้า */}
  <aside className="right">
    <Cart />
  </aside>
</div>

  );
}
