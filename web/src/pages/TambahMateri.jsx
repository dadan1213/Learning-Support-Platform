import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const TambahMateri = () => {
  const [formData, setFormData] = useState({
    judul: '',
    deskripsi: '',
    kategori: '',
    konten: ''
  });
  
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simpan ke database/API
    console.log('Materi baru:', formData);
    navigate('/materi-pembelajaran');
  };

  return (
    <div className="form-container">
      <h1>Tambah Materi Pembelajaran</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Judul Mata Pelajaran"
          value={formData.judul}
          onChange={(e) => setFormData({...formData, judul: e.target.value})}
          required
        />
        
        <textarea
          placeholder="Deskripsi"
          value={formData.deskripsi}
          onChange={(e) => setFormData({...formData, deskripsi: e.target.value})}
          required
        />
        
        <select
          value={formData.kategori}
          onChange={(e) => setFormData({...formData, kategori: e.target.value})}
        >
          <option value="">Pilih Kategori</option>
          <option value="Eksakta">Eksakta</option>
          <option value="Sosial">Sosial</option>
          <option value="Bahasa">Bahasa</option>
        </select>
        
        <textarea
          placeholder="Konten Materi"
          value={formData.konten}
          onChange={(e) => setFormData({...formData, konten: e.target.value})}
        />
        
        <button type="submit">Simpan Materi</button>
        <button type="button" onClick={() => navigate(-1)}>Batal</button>
      </form>
    </div>
  );
};

export default TambahMateri;