# DESIGN.md — HabitFlow

## 1. Adaptasi Gaya Desain & Konsep Visual
- **Estetika Editorial Monokrom & Merah Tua (`#6B0F1A`):** Memadukan permukaan netral monokrom (gelap/terang) dengan aksen merah tua `#6B0F1A`, sudut membulat (`rounded-2xl` / `rounded-3xl`), bayangan halus, serta tanpa unsur warna hijau.
- **Navigasi Mengambang (Glassmorphism):** Navbar minimalis dengan efek transparansi/blur, indikator garis merah tua pada menu aktif, dan tombol peralihan mode siang/malam.
- **Full-Screen Opening & Latar Kustom:** Bagian pembuka layar penuh berisi sapaan singkat dan panel di pojok layar untuk memilih preset gradasi atau mengunggah foto latar.
- **Responsivitas:** Tata letak menyesuaikan dari layar ponsel hingga layar lebar dengan kontrol yang nyaman disentuh.

## 2. Model Data & Persistensi `localStorage`
- Setiap item kebiasaan menyimpan `id`, `title`, `category`, `dailyTarget`, `dailyDone`, `weeklyTarget`, `weeklyDone`, `monthlyTarget`, `monthlyDone`, dan `notes`.
- Custom hook `useLocalStorage` menyimpan data kebiasaan, preferensi tema (`light`/`dark`), serta konfigurasi latar belakang ke `localStorage`, sekaligus menyediakan nilai *fallback* aman jika data kosong atau gagal di-parse.

## 3. Keputusan Teknis Komponen
- **React Router DOM:** Mengatur navigasi antar halaman (`/`, `/explore`, `/explore/:id`, `/manage`, `/about`, dan fallback `*`).
- **Chart.js:** Merender grafik capaian target harian, mingguan, dan bulanan secara reaktif terhadap perubahan state kebiasaan dan tema.
- **Integrasi API (`fetch` + `useEffect`):** Mengambil data inspirasi secara baca-saja dengan penanganan status *loading*, sukses, dan *error*.