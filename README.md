# Belajar PHP

Versi publik dari web Belajar PHP Database: 12 bab, 144 soal, simulator
logika, editor kode, profil dengan PIN, kode pemulihan, dan mode tamu.

Aplikasi ini memakai Supabase sebagai database. URL dan publishable key
Supabase TIDAK ada di repo ini. Saat deploy di Vercel, isi dua environment
variable ini:

- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`

Skrip `build.mjs` menyisipkan keduanya ke salinan `app/index.html` saat
build dan menulis hasilnya ke `dist/index.html`. Deploy akan gagal kalau
salah satu variable belum diisi, supaya tidak ada versi dengan placeholder
yang terbit.
