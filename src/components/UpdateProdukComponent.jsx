import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, Link, useNavigate } from "react-router-dom";

function UpdateProdukComponent() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [namaProduk, setNamaProduk] = useState("");
  const [jenisProduk, setJenisProduk] = useState("");
  const [stok, setStok] = useState("");
  const [hargaBeli, setHargaBeli] = useState("");
  const [hargaJual, setHargaJual] = useState("");
  const [status, setStatus] = useState("Tersedia");
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    axios
      .get(`https://api.roniprsty.com/produk/detail.php?id=${id}`)
      .then((res) => {
        const p = res.data;
        setNamaProduk(p.nama_produk);
        setJenisProduk(p.jenis_produk);
        setStok(p.stok);
        setHargaBeli(p.harga_beli);
        setHargaJual(p.harga_jual);
        setStatus(p.status);
      })
      .catch(() => setError("Gagal memuat data produk."));
  }, [id]);

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const updatedProduct = {
      id,
      nama_produk: namaProduk,
      jenis_produk: jenisProduk,
      stok,
      harga_beli: hargaBeli,
      harga_jual: hargaJual,
      status,
    };

    try {
      await axios.put("https://api.roniprsty.com/produk/update.php", updatedProduct);
      setSuccessMessage("Produk berhasil diperbarui!");
      setTimeout(() => navigate("/list-produk"), 1000);
    } catch (err) {
      setError("Gagal memperbarui produk.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Update Produk</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {successMessage && <div className="alert alert-success">{successMessage}</div>}
      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="form-label">Nama Produk</label>
          <input type="text" className="form-control" value={namaProduk} onChange={(e) => setNamaProduk(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Jenis Produk</label>
          <input type="text" className="form-control" value={jenisProduk} onChange={(e) => setJenisProduk(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Stok</label>
          <input type="number" className="form-control" value={stok} onChange={(e) => setStok(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Harga Beli</label>
          <input type="number" className="form-control" value={hargaBeli} onChange={(e) => setHargaBeli(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Harga Jual</label>
          <input type="number" className="form-control" value={hargaJual} onChange={(e) => setHargaJual(e.target.value)} />
        </div>
        <div className="mb-3">
          <label className="form-label">Status</label>
          <select className="form-select" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Tersedia">Tersedia</option>
            <option value="Tidak Tersedia">Tidak Tersedia</option>
          </select>
        </div>
        <button type="submit" className="btn btn-primary">Update Produk</button>
        <Link to="/list-produk" className="btn btn-secondary ms-2">Kembali</Link>
      </form>
    </div>
  );
}

export default UpdateProdukComponent;
