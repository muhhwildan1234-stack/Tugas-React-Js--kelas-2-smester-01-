import { useRef, useState } from 'react'
import { BACKGROUND_PRESETS } from '../App'

export default function OpeningHero({ bgConfig, onChangeBg }) {
  const fileInputRef = useRef(null)
  const [uploadNotice, setUploadNotice] = useState('')

  function handleSelectPreset(preset) {
    setUploadNotice('')
    onChangeBg({
      type: 'preset',
      value: preset.css,
      presetId: preset.id,
    })
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setUploadNotice('Pilih file gambar (JPG, PNG, atau WebP).')
      return
    }

    const maxBytes = 1.5 * 1024 * 1024
    if (file.size > maxBytes) {
      setUploadNotice('Ukuran gambar maksimal 1.5 MB agar tersimpan di browser.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      try {
        const result = String(reader.result || '')
        onChangeBg({
          type: 'image',
          value: result,
          presetId: null,
        })
        setUploadNotice('Foto latar berhasil diterapkan dan disimpan.')
      } catch {
        setUploadNotice('Penyimpanan lokal penuh. Coba pilih preset gradasi.')
      }
    }
    reader.readAsDataURL(file)
  }

  const backgroundStyle =
    bgConfig?.type === 'image' && bgConfig?.value
      ? {
          backgroundImage: `linear-gradient(to top, rgba(15, 15, 18, 0.86), rgba(24, 10, 13, 0.58)), url("${bgConfig.value}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }
      : {
          backgroundImage: bgConfig?.value || BACKGROUND_PRESETS[0].css,
        }

  return (
    <section
      style={backgroundStyle}
      className="relative min-h-[72svh] sm:min-h-[82vh] rounded-3xl overflow-hidden shadow-xl border border-white/10 p-5 sm:p-10 flex flex-col justify-between gap-6 text-white"
    >
      <div className="max-w-2xl space-y-3 sm:space-y-4 pt-2 sm:pt-4">
        <span
          className="inline-block text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] px-3 py-1 rounded-full border border-white/20 backdrop-blur-xs"
          style={{ backgroundColor: 'rgba(107, 15, 26, 0.68)' }}
        >
          Harian • Mingguan • Bulanan
        </span>

        <h1 className="text-2xl sm:text-5xl font-bold tracking-tight leading-snug sm:leading-tight">
          Konsistensi yang tenang, terukur, dan berkarakter.
        </h1>

        <p className="text-xs sm:text-base text-zinc-200/90 max-w-xl leading-relaxed">
          Kelola kebiasaan utama kamu dengan tampilan editorial monokrom dan aksen merah tua yang nyaman dilihat di HP maupun layar lebar.
        </p>
      </div>

      {/* Kontrol Pengganti Background di Pojok Kanan Bawah */}
      <div className="w-full sm:w-auto sm:self-end max-w-full sm:max-w-md rounded-2xl bg-zinc-950/80 backdrop-blur-md border border-white/15 p-3.5 sm:p-4 space-y-3 shadow-lg">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-zinc-200">
            Latar Pembuka
          </span>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3 py-1.5 rounded-xl text-xs font-semibold text-white transition hover:opacity-90 cursor-pointer"
            style={{ backgroundColor: '#6B0F1A' }}
          >
            Unggah Foto
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {BACKGROUND_PRESETS.map((preset) => {
            const active =
              bgConfig?.type === 'preset' && bgConfig?.presetId === preset.id
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset)}
                className={`px-2.5 py-1.5 rounded-xl text-[11px] sm:text-xs font-medium border transition cursor-pointer ${
                  active
                    ? 'border-white bg-white/15 text-white'
                    : 'border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10'
                }`}
              >
                {preset.label}
              </button>
            )
          })}
        </div>

        {uploadNotice && (
          <p className="text-[11px] text-rose-200">{uploadNotice}</p>
        )}
      </div>
    </section>
  )
} 