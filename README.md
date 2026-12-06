# CreatorFlow Studio

PWA dashboard untuk multi-channel YouTube, brief konten, pipeline produksi, dan persetujuan upload manual.

## Tersedia
- Dashboard dan multi-channel/niche.
- Brief Shorts 9:16 / video panjang 16:9.
- Status draft, produksi, review, disetujui, ditolak, terbit.
- Detail data konten, ekspor backup JSON.
- Tiga webhook n8n dan PWA installable.

## Belum terhubung
AI provider, YouTube OAuth/upload, database cloud, login, sinkronisasi, dan hosting belum dikonfigurasi. Workflow JSON adalah kerangka import, bukan integrasi produksi final. Upload tidak boleh dihubungkan ke YouTube sebelum approval disimpan di database dan diverifikasi server-side memakai token sekali pakai. Jangan percaya flag approved dari browser saja.

## Deploy GitHub Pages
Unggah semua isi folder ke root branch main. Aktifkan GitHub Actions. Pada Settings > Pages pilih GitHub Actions sebagai deployment source. Workflow deploy otomatis berjalan saat push.

## n8n
Import n8n/creatorflow-workflow.json. Tambahkan node AI pada jalur produksi; tambahkan database approval dan validasi token di jalur upload sebelum node YouTube. Simpan OAuth/API keys di n8n Credentials, jangan di frontend atau GitHub.

## Android
Setelah HTTPS Pages aktif, buka Chrome Android > menu > Install app / Add to Home screen.

## Validasi proyek
Jalankan `node scripts/validate.mjs` untuk memeriksa aset wajib, JSON, dan sintaks JavaScript.
Baca `SECURITY.md` sebelum mengaktifkan upload YouTube.
