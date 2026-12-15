import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="space-y-4 text-center py-10">
      <h1 className="text-2xl font-bold text-slate-900">Halaman Tidak Ditemukan</h1>
      <p className="text-slate-600">
        Alamat URL yang kamu buka tidak tersedia.
      </p>
      <Link
        to="/"
        className="inline-block px-4 py-2 rounded-lg bg-indigo-600 text-white text-sm font-medium"
      >
        Kembali ke Dashboard
      </Link>
    </section>
  )
}