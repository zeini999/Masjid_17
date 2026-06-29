import React, { useState } from 'react';
import api from '../../../../../../../../services/api';
import styles from './FormDaftarProgram.module.css';

function FormDaftarProgram() {
  const [nama, setNama] = useState('');
  const [alamat, setAlamat] = useState('');
  const [noTelp, setNoTelp] = useState('');
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return; // cegah double submit

    setIsLoading(true);
    setMessage('');
    setIsError(false);

    try {
      const res = await api.post('/api/daftar', {
        nama: nama.trim(),
        alamat: alamat.trim(),
        noTelp: noTelp.trim(),
      });

      const nomor = res.data?.nomor_kajian;
      const msg = res.data?.message;

      if (nomor) {
        setMessage(`Pendaftaran berhasil! Nomor Kajian Anda: ${nomor}`);
        setIsError(false);
      } else {
        // fallback jika backend mengirim message saja
        setMessage(msg || 'Pendaftaran berhasil');
        setIsError(false);
      }

      // Kosongkan input form setelah submit berhasil
      setNama('');
      setAlamat('');
      setNoTelp('');
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || 'Terjadi kesalahan';
      setMessage(msg);
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>Daftar Program</h2>
      {message && (
        <p className={isError ? styles.messageError : styles.messageSuccess}>
          {message}
        </p>
      )}
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label className={styles.label}>Nama:</label>
          <input
            type="text"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className={styles.input}
            required
            minLength={2}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Alamat:</label>
          <input
            type="text"
            value={alamat}
            onChange={(e) => setAlamat(e.target.value)}
            className={styles.input}
            required
            minLength={5}
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Nomor Telepon:</label>
          <input
            type="text"
            value={noTelp}
            onChange={(e) => setNoTelp(e.target.value)}
            className={styles.input}
            required
            inputMode="tel"
            pattern="^[0-9+\s-]{8,20}$"
          />
        </div>
        <button type="submit" className={styles.button} disabled={isLoading}>
          {isLoading ? 'Sedang mendaftar...' : 'Daftar'}
        </button>
      </form>
    </div>
  );
}

export default FormDaftarProgram;

