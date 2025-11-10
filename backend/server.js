// server.js
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Data awal (sama seperti contoh kamu)
let data = [
  {
    id: 1,
    nama: "Lilis Suryani",
    email: "lilis@gmail.com",
    nohp: "08123456789"
  }
];

// Route utama menampilkan data langsung
app.get("/", (req, res) => {
  res.json(data);
});

// Route GET semua data
app.get("/mahasiswa", (req, res) => {
  res.json(data);
});

// Route POST untuk tambah data
app.post("/mahasiswa", (req, res) => {
  const body = req.body;

  if (!body || !body.nama) {
    return res.status(400).json({ error: "Data tidak lengkap, minimal ada 'nama'" });
  }

  const nextId = data.length > 0 ? Math.max(...data.map((d) => d.id)) + 1 : 1;
  const newItem = {
    id: nextId,
    nama: body.nama,
    email: body.email || "",
    nohp: body.nohp || ""
  };

  data.push(newItem);
  res.status(201).json(newItem);
});

// Route PUT untuk update data
app.put("/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = data.findIndex((d) => d.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Data tidak ditemukan" });
  }

  const body = req.body;
  data[index] = {
    ...data[index],
    nama: body.nama || data[index].nama,
    email: body.email || data[index].email,
    nohp: body.nohp || data[index].nohp
  };

  res.json(data[index]);
});

// Route DELETE untuk hapus data
app.delete("/mahasiswa/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const exists = data.some((d) => d.id === id);

  if (!exists) {
    return res.status(404).json({ error: "Data tidak ditemukan" });
  }

  data = data.filter((d) => d.id !== id);
  res.json({ message: "Data berhasil dihapus" });
});

// Jalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
