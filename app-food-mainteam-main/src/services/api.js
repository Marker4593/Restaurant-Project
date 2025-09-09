const BASE_URL = "https://54.165.154.143:3148/f0de5f29-9d77-419c-8be9-169ccb882360.mock.pstmn.io/resterrant"; // เปลี่ยนเป็น URL จริง

export async function fetchItems() {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Fetch items failed");
  return res.json();
}

export async function fetchItem(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Fetch item failed");
  return res.json();
}

export async function createItem(data) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Create item failed");
  return res.json();
}

export async function updateItem(id, data) {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Update item failed");
  return res.json();
}

export async function deleteItem(id) {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Delete item failed");
  return res.json();
}
