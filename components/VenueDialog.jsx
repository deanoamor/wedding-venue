"use client";

import { useEffect, useRef } from "react";
import { fotoUrl, petaUrl, rupiah, tahunHarga, teksKapasitas } from "@/lib/venues";

const Tautan = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>
);

export default function VenueDialog({ gedung: g, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    if (g && !ref.current.open) ref.current.showModal();
  }, [g]);

  const cari = g && new URLSearchParams({ udm: "2", q: `${g.nama} ${g.kota} wedding` });

  return (
    <dialog ref={ref} aria-labelledby="d-nama" onClose={onClose}>
      {g && (
        <>
          {g.foto && <img key={g.foto} src={fotoUrl(g.foto)} alt="" referrerPolicy="no-referrer" style={{ objectPosition: g.fotoPosisi }} />}
          <div className="d-body">
            {g.kredit && (
              <p className="kredit note">
                <Tautan href={g.kredit.url}>{g.kredit.teks}</Tautan>
                {" · "}
                <Tautan href={g.kredit.lisensiUrl}>{g.kredit.lisensi}</Tautan>
              </p>
            )}
            {g.fotoHalaman && (
              <p className="kredit note">
                <Tautan href={g.fotoHalaman}>Foto dari {new URL(g.fotoHalaman).hostname.replace("www.", "")}</Tautan>
                {" · "}
                {{
                  kuat: "cocok: nama terbaca atau dari akun venue",
                  sedang: "keterangan unggahan menyebut venue ini",
                  lemah: "belum pasti, hanya dari halaman penjual",
                }[g.fotoYakin]}
              </p>
            )}
            <h3 id="d-nama">{g.nama}</h3>
            <p>{g.kota}, {g.provinsi}</p>
            <dl>
              <dt>Tipe tempat</dt><dd>{g.tipe}</dd>
              <dt>Kapasitas</dt><dd>{teksKapasitas(g)}</dd>
              <dt>Sewa tempat</dt><dd>{g.harga ? `${rupiah(g.harga)} (${tahunHarga(g)})` : "Belum diketahui"}</dd>
              <dt>Alamat</dt>
              <dd>
                <a className="peta" href={petaUrl(g)} target="_blank" rel="noreferrer">
                  {g.alamat ?? "Cari di Google Maps"} ↗
                </a>
              </dd>
              <dt>Telepon</dt><dd>{g.telepon ?? "Belum diketahui"}</dd>
            </dl>
            <p className="note">
              {g.catatan} Harga bisa sudah berubah, konfirmasi ke pengelola.
            </p>
            <ul className="sumber">
              {g.sumber.map((s) => <li key={s.url}><Tautan href={s.url}>{s.nama}</Tautan></li>)}
              <li><Tautan href={`https://www.google.com/search?${cari}`}>Lihat foto di Google Images</Tautan></li>
            </ul>
            <form method="dialog"><button className="pill pill-line">Tutup</button></form>
          </div>
        </>
      )}
    </dialog>
  );
}
