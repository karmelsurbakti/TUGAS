import React, { useEffect, useState } from "react";
import axios from "axios";

export default function App() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/data")
      .then((res) => setData(res.data))
      .catch((err) => console.error("Gagal ambil data:", err));
  }, []);

  return (
    <div style={{
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      textAlign: "center",
    }}>
      <h1 style={{ color: "#333" }}>📋 Daftar Mahasiswa</h1>
      {data.length === 0 ? (
        <p>Sedang memuat data...</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {data.map((item) => (
            <li key={item.id} style={{
              background: "#f5f5f5",
              margin: "10px auto",
              width: "60%",
              padding: "10px",
              borderRadius: "10px",
              boxShadow: "0 0 5px rgba(0,0,0,0.1)"
            }}>
              <strong>{item.nama}</strong><br />
              <span>{item.jurusan}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
