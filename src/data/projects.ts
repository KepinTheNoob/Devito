import type { Project, MapAreaConfig } from '../types';

export const mapAreas: MapAreaConfig[] = [
  {
    id: 'project1',
    name: 'Pelatihan Komposting Limbah Cangkang Kerang',
    description: 'Pelaksanaan workshop pembuatan pupuk organik (fertilizer) memanfaatkan campuran cangkang kerang dan sampah organik rumah tangga bagi perangkat desa dan warga.',
    color: '#d97706', // Amber glow
    pulseLatLng: [460, 780],
    coordinates: [
      [
        [362, 310], [163, 479], [222, 571], [186, 635], [212, 664], [198, 687], [310, 805], [235, 906], [440, 1152], [509, 1059], [691, 1251], [758, 1133], [579, 933], [648, 827], [529, 514]
      ]
    ]
  },
  {
    id: 'project2',
    name: 'Sosialisasi Manfaat dan Alur Pengelolaan Sampah Organik',
    description: 'Pelaksanaan seminar edukasi mengenai manfaat kimiawi fertilizer cangkang kerang guna menumbuhkan kemandirian pengelolaan sampah di tingkat komunitas.',
    color: '#0284c7', // Sky blue glow
    pulseLatLng: [216, 401],
    coordinates: [
      [
        [325, 322], [161, 323], [108, 383], [168, 481]
      ]
    ]
  }
];

export const projectsData: Project[] = [
  {
    id: 'project1-details',
    title: 'Pelatihan Komposting Limbah Cangkang Kerang',
    description: 'Workshop pembuatan pupuk organik memanfaatkan cangkang kerang dan sampah organik.',
    longDescription: 'Masalah Prioritas: Penumpukan sampah mentah cangkang kerang akibat aktivitas pengupasan nelayan yang belum diolah lebih lanjut, sehingga berpotensi merusak sanitasi pemukiman RT 010 Desa Ketapang.\n\nProgram Utama: Pelatihan Komposting Limbah Cangkang Kerang.\n\nPelaksanaan workshop pembuatan pupuk organik (fertilizer) memanfaatkan campuran cangkang kerang dan sampah organik rumah tangga bagi perangkat desa dan warga.',
    category: 'pelatihan',
    tags: ['Workshop', 'Pupuk Organik', 'Sanitasi'],
    mapArea: 'project1'
  },
  {
    id: 'project2-details',
    title: 'Sosialisasi Manfaat dan Alur Pengelolaan Sampah Organik',
    description: 'Seminar edukasi mengenai manfaat kimiawi fertilizer cangkang kerang.',
    longDescription: 'Masalah Prioritas: Minimnya kesadaran, inisiatif sosial, serta literasi masyarakat lokal mengenai alternatif pemanfaatan limbah padat cangkang kerang menjadi produk turunan bernilai guna.\n\nProgram Utama: Sosialisasi Manfaat dan Alur Pengelolaan Sampah Organik.\n\nPelaksanaan seminar edukasi mengenai manfaat kimiawi fertilizer cangkang kerang guna menumbuhkan kemandirian pengelolaan sampah di tingkat komunitas.',
    category: 'edukasi',
    tags: ['Sosialisasi', 'Edukasi', 'Kemandirian'],
    mapArea: 'project2'
  }
];
