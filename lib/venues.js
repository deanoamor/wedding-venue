import { TAHUN_HARGA } from "./tahun-harga";
import { BOGOR } from "./data-bogor";
import { DEPOK } from "./data-depok";
import { FOTO } from "./foto";
import { JAKARTA } from "./data-jakarta";

export const WILAYAH = ["Jakarta Pusat", "Jakarta Selatan", "Jakarta Timur", "Jakarta Barat", "Jakarta Utara", "Depok", "Cibinong", "Bogor"];
// Foto dari Google menggantikan foto kawasan. Foto berlisensi (ada kreditnya) tetap dipakai.
const pakaiFoto = (g) => {
  const f = FOTO[g.nama];
  if (!f || (g.foto && !g.fotoTanda)) return g;
  return { ...g, foto: f.foto, fotoHalaman: f.halaman, fotoYakin: f.yakin, fotoTanda: null, fotoPosisi: null, kredit: null };
};

export const GEDUNG = [...JAKARTA, ...DEPOK, ...BOGOR].filter((g) => WILAYAH.includes(g.kota)).map(pakaiFoto);

export const saring = (kota) =>
  GEDUNG.filter((g) => !kota || g.kota === kota)
    .sort((a, b) => a.nama.localeCompare(b.nama, "id"));

const angka = (n) => n.toLocaleString("id-ID");
// next/image tidak dipakai, jadi basePath untuk foto lokal ditambahkan sendiri.
export const fotoUrl = (foto) => foto.startsWith("/") ? (process.env.NEXT_PUBLIC_BASE ?? "") + foto : foto;
export const rupiah = (n) => `Rp${angka(n)} juta`;
export const teksKapasitas = (g) =>
  g.kapasitas ? `hingga ${angka(g.kapasitas)} tamu` : "kapasitas belum diketahui";
// Tahun di belakang harga; lihat lib/tahun-harga.js untuk artinya.
export const tahunHarga = (g) => TAHUN_HARGA[g.nama] ?? "tahun tidak diketahui";
export const hargaRingkas = (g) =>
  g.harga ? `Sewa mulai ${rupiah(g.harga)} (${tahunHarga(g)})` : "Sewa belum diketahui";
export const petaUrl = (g) =>
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent([g.nama, g.alamat, g.kota].filter(Boolean).join(", "));
