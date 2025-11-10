import { useEffect, useState } from "react";

function App() {
  // Ubah nama state dari "users" menjadi "dataPengguna"
  const [dataPengguna, setDataPengguna] = useState([]);

  useEffect(() => {
    // Ambil data dari API
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((hasil) => setDataPengguna(hasil)) // ubah nama variabel di sini juga
      .catch((error) => console.error("Gagal mengambil data:", error));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px", fontFamily: "sans-serif" }}>
      <h1 style={{ color: "#2c3e50" }}>📋 Daftar Data Pengguna</h1>

      {dataPengguna.length > 0 ? (
        <table
          border="1"
          cellPadding="12"
          cellSpacing="0"
          style={{
            margin: "30px auto",
            borderCollapse: "collapse",
            width: "85%",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          <thead style={{ backgroundColor: "#2c3e50", color: "white" }}>
            <tr>
              <th>No</th>
              <th>Nama Lengkap</th>
              <th>Email</th>
              <th>Kota</th>
              <th>Nomor Telepon</th>
            </tr>
          </thead>
          <tbody>
            {dataPengguna.map((pengguna, index) => (
              <tr
                key={pengguna.id}
                style={{
                  backgroundColor: index % 2 === 0 ? "#f9f9f9" : "#ffffff",
                  transition: "background-color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#e8f4ff")}
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    index % 2 === 0 ? "#f9f9f9" : "#ffffff")
                }
              >
                <td>{index + 1}</td>
                <td style={{ fontWeight: "600", color: "#34495e" }}>{pengguna.name}</td>
                <td style={{ color: "#2980b9" }}>{pengguna.email}</td>
                <td>{pengguna.address.city}</td>
                <td>{pengguna.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ color: "#555", fontSize: "18px" }}>⏳ Sedang memuat data...</p>
      )}
    </div>
  );
}

export default App;
