"use client";

import { useState } from "react";
import VenueDialog from "./VenueDialog";
import { WILAYAH, fotoUrl, hargaRingkas, petaUrl, saring, teksKapasitas } from "@/lib/venues";

const PER_HALAMAN = 12;

export default function VenueBrowser() {
  const [kota, setKota] = useState("");
  const [batas, setBatas] = useState(PER_HALAMAN);
  const [dipilih, setDipilih] = useState(null);
  const hasil = saring(kota);

  const ganti = (baru) => {
    setKota(baru);
    setBatas(PER_HALAMAN);
  };

  return (
    <>
      <div className="lokasi" role="group" aria-label="Filter lokasi">
        {["", ...WILAYAH].map((w) => (
          <button key={w} type="button" aria-pressed={kota === w} onClick={() => ganti(w)}>
            {w || "Semua"} ({saring(w).length})
          </button>
        ))}
      </div>
      <p className="status" aria-live="polite">{hasil.length} gedung</p>

      <ul className="grid">
        {hasil.slice(0, batas).map((g) => (
          <li key={g.nama}>
            <button type="button" className="card" onClick={() => setDipilih(g)}>
              <div className="foto">
                {g.foto
                  ? <img src={fotoUrl(g.foto)} alt="" loading="lazy" referrerPolicy="no-referrer" />
                  : <span className="tanpa-foto">Belum ada foto</span>}
                {g.fotoYakin === "lemah" && <span className="tanda">Foto belum pasti</span>}
                {g.fotoTanda && <span className="tanda">{g.fotoTanda}</span>}
              </div>
              <h3>{g.nama}</h3>
              <p>{g.kota}, {g.provinsi}</p>
              <p>{g.tipe} · {teksKapasitas(g)}</p>
              <p>{g.telepon ?? "Telepon belum diketahui"}</p>
              <p className="harga">{hargaRingkas(g)}</p>
            </button>
            <a className="peta" href={petaUrl(g)} target="_blank" rel="noreferrer">
              {g.alamat ?? "Cari di Google Maps"} ↗
            </a>
          </li>
        ))}
      </ul>
      {hasil.length > batas && (
        <div className="more">
          <button type="button" className="pill pill-line" onClick={() => setBatas(batas + PER_HALAMAN)}>
            Tampilkan lebih banyak
          </button>
        </div>
      )}

      <VenueDialog gedung={dipilih} onClose={() => setDipilih(null)} />
    </>
  );
}
