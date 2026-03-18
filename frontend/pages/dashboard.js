"use client";
import { useEffect, useState } from "react";

export default function Dashboard() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [token, setToken] = useState(null);

  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    console.log("TOKEN:", storedToken);

    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // LOAD PRODUCTS
  const loadProducts = async () => {
    if (!token) return;

    const res = await fetch("http://127.0.0.1:8000/api/products/", {
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    const data = await res.json();
    console.log("LOAD:", data);

    if (Array.isArray(data)) {
      setProducts(data);
    } else {
      setProducts([]);
    }
  };

  useEffect(() => {
    if (token) {
      loadProducts();
    }
  }, [token]);

  // ADD PRODUCT
  const addProduct = async () => {
    console.log("ADDING with token:", token);

    const res = await fetch("http://127.0.0.1:8000/api/products/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
      },
      body: JSON.stringify({
        name,
        description: "test",
        price: Number(price),
        quantity: 1,
      }),
    });

    const data = await res.json();
    console.log("ADD:", data);

    setName("");
    setPrice("");

    loadProducts();
  };

  // DELETE PRODUCT
  const deleteProduct = async (id) => {
    await fetch(`http://127.0.0.1:8000/api/products/${id}/`, {
      method: "DELETE",
      headers: {
        Authorization: "Bearer " + token,
      },
    });

    loadProducts();
  };

  return (
    <div>
      <h2>Dashboard</h2>

      <h3>Add Product</h3>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
      />
      <button onClick={addProduct}>Add</button>

      <h3>Products</h3>

      {products.length > 0 ? (
        products.map((p) => (
          <div key={p.id}>
            {p.name} - ₹{p.price}
            <button onClick={() => deleteProduct(p.id)}>Delete</button>
          </div>
        ))
      ) : (
        <p>No products found</p>
      )}
    </div>
  );
}