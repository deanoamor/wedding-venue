import VenueBrowser from "@/components/VenueBrowser";

export default function Page() {
  return (
    <>
      <header className="top">
        <span className="logo">Gedung Nikah</span>
        <span>Database internal</span>
      </header>
      <main>
        <h1>Database gedung</h1>
        <p className="lead">Jakarta, Depok, Cibinong, dan Bogor. Cek ulang harga dan tanggal ke pengelola. Tahun dalam kurung adalah tahun sumber harga; "cek 2026" berarti dilihat di halaman aktif tanpa tahun.</p>
        <VenueBrowser />
        <p className="note">Foto dari Google hanya untuk pemakaian internal. Hak cipta milik pemilik foto.</p>
      </main>
    </>
  );
}
