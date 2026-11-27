import type { ComparisonSectionData } from '../types/comparison'

export const comparisons: ComparisonSectionData[] = [
  {
    id: 'navbar',
    number: '01',
    eyebrow: 'DESAIN NAVIGASI',
    title: 'Navigasi Atas & Kesan Merek',
    prompt: 'Pilih gaya navigasi atas yang paling ramah dan jelas.',
    options: [
      {
        id: 'A',
        title: 'Minimalis Bersih',
        preview: '/images/comparisons/navbar-a.png',
        description: 'Navigasi atas bersih dengan logo teks, tautan yang nggak berisik, dan tombol ajakan yang lembut.',
      },
      {
        id: 'B',
        title: 'Botanis Ekspresif',
        preview: '/images/comparisons/navbar-b.png',
        description: 'Blok merek dengan lambang, navigasi model pil, dan tombol hijau hutan yang kontras.',
      },
    ],
  },
  {
    id: 'hero',
    number: '02',
    eyebrow: 'BAGIAN UTAMA',
    title: 'Kesan Pertama & Cara Bercerita',
    prompt: 'Pilih: dua kolom yang rapi atau latar penuh yang bikin betah.',
    options: [
      {
        id: 'A',
        title: 'Dua Kolom Rapi',
        preview: '/images/comparisons/hero-a.png',
        description: 'Latar penuh bernuansa alam, lapisan gelap, dan tombol ajakan di tengah.',
      },
      {
        id: 'B',
        title: 'Tengah Penuh Suasana',
        preview: '/images/comparisons/hero-b.png',
        description: 'Komposisi dua kolom yang seimbang, huruf serif, dan foto pemandangan dalam bingkai.',
      },
    ],
  },
  {
    id: 'gallery',
    number: '03',
    eyebrow: 'GALERI DESTINASI',
    title: 'Tampilan Galeri Destinasi',
    prompt: 'Pilih cara menampilkan pemandangan Jawa Barat yang paling pas.',
    options: [
      {
        id: 'A',
        title: 'Tiga Kolom Beraturan',
        preview: '/images/comparisons/gallery-a.png',
        description: 'Mosaik ala majalah yang nggak simetris, dengan foto potret tinggi dan foto pemandangan bertumpuk.',
      },
      {
        id: 'B',
        title: 'Mosaik Majalah',
        preview: '/images/comparisons/gallery-b.png',
        description: 'Ukuran kartu 4:3 yang sama, gampang dipindai, dan bobot visualnya adil buat semua destinasi.',
      },
    ],
  },
]
