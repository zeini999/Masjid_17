const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
app.use(cors());
app.use(express.json());

// --- Simple in-memory rate limiter (per IP) ---
// Catatan: untuk produksi sebaiknya pakai shared store (redis)
const rateLimitStore = new Map();
const rateLimit = ({ windowMs, max }) => (req, res, next) => {
  const ip = req.ip || req.connection?.remoteAddress || 'unknown';
  const now = Date.now();

  const record = rateLimitStore.get(ip) || { count: 0, start: now };

  if (now - record.start > windowMs) {
    record.count = 1;
    record.start = now;
  } else {
    record.count += 1;
  }

  rateLimitStore.set(ip, record);

  if (record.count > max) {
    return res.status(429).json({
      message: `Terlalu banyak percobaan. Coba lagi dalam ${Math.ceil((windowMs - (now - record.start)) / 1000)} detik.`,
    });
  }

  return next();
};


// --- Koneksi database ---
const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Ganti sesuai password MySQL
  database: 'masjid17_program'
});

// --- Test API ---
app.get('/', (req, res) => {
  res.send('API Masjid 17 jalan 🚀');
});

// --- Endpoint daftar program ---
app.post('/api/daftar', rateLimit({ windowMs: 60_000, max: 5 }), (req, res) => {
  const { nama, alamat, noTelp } = req.body;

  const cleanNama = typeof nama === 'string' ? nama.trim() : '';
  const cleanAlamat = typeof alamat === 'string' ? alamat.trim() : '';
  const cleanNoTelp = typeof noTelp === 'string' ? noTelp.trim() : '';

  if (!cleanNama || !cleanAlamat || !cleanNoTelp) {
    return res.status(400).json({ message: 'Nama, alamat, dan nomor telepon wajib diisi' });
  }

  if (cleanNama.length < 2) {
    return res.status(400).json({ message: 'Nama minimal 2 karakter' });
  }

  if (cleanAlamat.length < 5) {
    return res.status(400).json({ message: 'Alamat minimal 5 karakter' });
  }

  // validasi nomor telepon sederhana: angka + tanda bantu (opsional + - spasi)
  if (!/^[0-9+\s-]{8,20}$/.test(cleanNoTelp)) {
    return res.status(400).json({ message: 'Nomor telepon tidak valid' });
  }


  // Cek apakah nama+alamat sudah ada
  const checkQuery = 'SELECT * FROM jamaah WHERE nama = ? AND alamat = ?';
  db.query(checkQuery, [cleanNama, cleanAlamat], (err, results) => {

    if (err) {
      console.error('Database error:', err);  // Log error untuk debugging
      return res.status(500).json({ message: 'Database error', error: err.message });
    }

    if (results.length > 0) {
      // Jika sudah terdaftar, kirimkan nomor kajian yang terdaftar
      const existingKajian = results[0].no_kajian;
      return res.status(400).json({
        message: `Sudah terdaftar. Nomor Kajian Anda: ${existingKajian}`,
        nomor_kajian: existingKajian
      });
    }

    // Ambil nomor kajian terakhir untuk menentukan nomor kajian berikutnya
    const nomorKajianQuery = 'SELECT MAX(CAST(no_kajian AS UNSIGNED)) AS last_no_kajian FROM jamaah';
    db.query(nomorKajianQuery, (err2, result) => {
      if (err2) {
        console.error('Error fetching nomor kajian terakhir:', err2);  // Log error untuk debugging
        return res.status(500).json({ message: 'Error fetching nomor kajian terakhir', error: err2.message });
      }

      let newNomorKajian = '01'; // Default pertama kali jika tidak ada data
      if (result[0].last_no_kajian !== null) {
        // Increment nomor kajian terakhir
        newNomorKajian = String(result[0].last_no_kajian + 1).padStart(2, '0'); // Format dua digit
      }

      // Masukkan data baru ke tabel jamaah
      const insertQuery = 'INSERT INTO jamaah (nama, alamat, no_hp, no_kajian) VALUES (?, ?, ?, ?)';
      db.query(insertQuery, [cleanNama, cleanAlamat, cleanNoTelp, newNomorKajian], (err3, results2) => {

        if (err3) {
          console.error('Database insertion error:', err3);  // Log error untuk debugging
          return res.status(500).json({ message: 'Database error', error: err3.message });
        }

        // Kirimkan nomor kajian ke client
        res.json({
          message: `Pendaftaran berhasil. Selamat! Nomor Kajian Anda: ${newNomorKajian}`,
          nomor_kajian: newNomorKajian
        });
      });
    });
  });
});

// --- Jalankan server ---
app.listen(5000, () => console.log('Server running on port 5000'));