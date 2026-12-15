# Catatan penggunaan AI

| Tahap          | Prompt yang saya pakai                                                   | Hasil / masalah                            | Perubahan saya                                                | Cara saya menguji                             |
| -------------- | ------------------------------------------------------------------------ | ------------------------------------------ | ------------------------------------------------------------- | --------------------------------------------- |
| 1. Rancang     | "Tinjau DESIGN.md saya, petakan syarat wajib ke komponen."               | Muncul ide toggle mode sebagai fitur unik  | Saya pilih mode toggle                                        | Baca ulang DESIGN.md                          |
| 2. ItemForm    | "Bantu buat controlled form dengan validasi judul dan progress ≤ total." | AI kirim form + validasi                   | Saya tambahkan pesan error per kondisi                        | Submit kosong, judul 1 char, progress > total |
| 3. API         | "fetch Jikan top anime dengan loading dan error state."                  | Kode fetch jalan, tapi StrictMode fetch 2× | Saya tambahkan flag `cancelled` di cleanup                    | Matikan network → panel error muncul          |
| 4. Chart       | "Bar chart distribusi status dengan react-chartjs-2."                    | Register modul chart.js kurang             | Saya tambahkan `BarController`                                | Chart muncul, ubah data → chart ikut          |
| 5. Toggle mode | "Buat ModeToggle yang ubah state mode di App."                           | Mode berubah tapi statistik tidak          | Saya filter `items.filter(i => i.type === mode)` di Dashboard | Klik toggle → angka & chart berubah           |
