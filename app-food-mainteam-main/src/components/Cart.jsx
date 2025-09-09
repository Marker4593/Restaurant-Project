import { useCart } from "../contexts/CartContext.jsx";

export default function Cart() {
  const { items, addItem, decrease, remove, clear, total } = useCart();

  if (!items.length)
    return <div className="cart empty">ตะกร้าว่าง — เลือกเมนูจากด้านซ้ายได้เลย</div>;

  return (
    <div className="cart">
      <h3>ตะกร้าของคุณ</h3>
      <ul className="cart-list">
        {items.map((i) => (
          <li key={i.id} className="cart-item">
            <img src={i.image} alt={i.name} />
            <div className="cart-info">
              <div className="cart-name">{i.name}</div>
              <div className="cart-actions">
                <button onClick={() => decrease(i.id)}>-</button>
                <span className="qty">{i.qty}</span>
                <button onClick={() => addItem(i, 1)}>+</button>
                <button className="link danger" onClick={() => remove(i.id)}>
                  ลบ
                </button>
              </div>
            </div>
            <div className="cart-price">
              {(i.price * i.qty).toLocaleString()} ฿
            </div>
          </li>
        ))}
      </ul>
      <div className="cart-footer">
        <div className="total">ยอดรวม: {total.toLocaleString()} ฿</div>
        <div className="cart-btns">
          <button className="btn ghost" onClick={clear}>ล้างตะกร้า</button>
          <a className="btn" href="/checkout">ไปหน้า Checkout</a>
        </div>
      </div>
    </div>
  );
}
