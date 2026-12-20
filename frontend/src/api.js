// Backend se baat karne wale saare functions yahan hain

async function request(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export function getProducts(category = "All", search = "") {
  const params = new URLSearchParams({ category, search });
  return request("/api/products?" + params.toString());
}

export function placeOrder(items, customer) {
  return request("/api/orders", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items, customer })
  });
}

export function subscribe(email) {
  return request("/api/subscribe", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email })
  });
}
