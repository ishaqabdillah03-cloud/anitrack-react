# DESIGN — AniTrack

## Masalah dan pengguna

- Masalah: Pencatat anime/manga masih tersebar di notes & spreadsheet, tidak ada ringkasan progres.
- Pengguna utama: Pelajar/anime enthusiast yang mengikuti banyak judul sekaligus.
- Aksi utama: Menambah judul, menandai status, tracking progres, menandai favorit.

## Fitur

- Fitur wajib: dashboard + 3 kartu statistik + grafik, list + search + filter,
  detail per ID, CRUD lokal, validasi, API read-only, localStorage, routing, responsif.
- Fitur unik: **Mode Toggle Anime ↔ Manga** — seluruh aplikasi berubah konteks
  (statistik, chart, list, form) hanya dengan satu klik.
- Tambahan (jika sempat): sorting alfabetis, "+1 progress" cepat di detail.

## Halaman dan alur pengguna

| Route        | Isi halaman                                                          | Aksi utama                  |
| ------------ | -------------------------------------------------------------------- | --------------------------- |
| /            | Sapaan, 4 kartu statistik, bar chart status, trending dari Jikan API | Lihat ringkasan             |
| /explore     | Grid item sesuai mode, search, filter status, filter favorit         | Cari & buka detail          |
| /explore/:id | Cover, badge status, progress bar, catatan                           | Toggle favorit, +1 progress |
| /manage      | Tabel item + form tambah/edit + hapus (konfirmasi)                   | CRUD                        |
| /about       | Tujuan aplikasi + info pembuat                                       | —                           |
| \*           | Not Found + tombol kembali                                           | Kembali                     |

Alur utama: Dashboard → toggle mode → Explore → search → detail → manage → edit → refresh.

## Sketsa tampilan

- Desktop: navbar sticky + grid 5 kolom kartu, dashboard 2 kolom (chart kiri, trending kanan).
- Mobile: navbar 2 baris, kartu 2 kolom, form full width.
- Gaya: dark mode (slate-950 + indigo/fuchsia gradient), referensi Vercel Geist.
- Kondisi UI: empty state, loading skeleton API, error API, input invalid.

## Model data

- Entitas: `Item`
- Field: id (string), title (string), type ('anime'|'manga'), genre (string),
  status ('current'|'completed'|'planned'|'dropped'), progress (number),
  total (number), rating (0–10), favorite (bool), imageUrl (string),
  notes (string), createdAt (ISO string).
- Key localStorage: `anitrack.items`, `anitrack.mode`
- API: Jikan v4 `/top/{anime|manga}?limit=6` — tampil di panel Trending dashboard.

## Komponen dan aliran data

| Komponen      | Tanggung jawab                  | Props / callback                 |
| ------------- | ------------------------------- | -------------------------------- |
| Navbar        | Navigasi + toggle mode          | mode, setMode                    |
| ModeToggle    | Ubah konteks anime/manga        | mode, setMode                    |
| StatCard      | Kartu angka ringkasan           | label, value, icon, accent       |
| StatusChart   | Bar chart distribusi status     | items, mode                      |
| TrendingPanel | fetch Jikan API + loading/error | mode                             |
| ItemCard      | Kartu item + tombol favorit     | item, onToggleFavorite           |
| ItemForm      | Controlled form tambah/edit     | initialItem, defaultType, onSave |
| SearchBar     | Input search controlled         | value, onChange                  |

- Pemilik state koleksi: `App.jsx` (lifted state via `useLocalStorage`).
- Setelah form disimpan: parent update array tanpa mutasi → item muncul di semua halaman.
- Hook: `useLocalStorage`.
- Angka & grafik dihitung dari filter `items.filter(i => i.type === mode)`.

## Kriteria selesai

- [ ] CRUD jalan & persist setelah refresh
- [ ] Search + filter + detail + chart + toggle mode jalan
- [ ] API loading/error terlihat
- [ ] Ponsel & desktop teruji

- [ ] Form valid → item baru muncul & bisa dibuka detailnya
- [ ] Input kosong / judul < 2 char / progress > total → ditolak dengan pesan
- [ ] Edit & hapus → refresh halaman → perubahan tetap ada
- [ ] Batal konfirmasi hapus → item tetap ada
- [ ] Search sendiri & filter sendiri & gabungan → list sesuai
- [ ] Reset filter dari empty state berfungsi
- [ ] Refresh setelah CRUD → kartu statistik & chart ikut berubah
- [ ] API normal (trending tampil) & API gagal (matikan Network → panel error, CRUD tetap jalan)
- [ ] Buka /explore/:id langsung dari URL & refresh → tetap tampil (butuh SPA fallback di hosting)
- [ ] URL acak → 404 page + tombol kembali
- [ ] Toggle Anime ↔ Manga → angka, chart, dan list berubah
- [ ] Ponsel 375px & desktop 1440px → semua terbaca, chart tidak overflow
- [ ] npm run build sukses
