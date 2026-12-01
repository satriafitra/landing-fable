import { ImageSourcePropType } from 'react-native';

export type Category =
  | 'Semua'
  | 'Desk Mat'
  | 'Stand & Arm'
  | 'Cable Management'
  | 'Lighting'
  | 'Charging';

export const CATEGORIES: Category[] = [
  'Semua',
  'Desk Mat',
  'Stand & Arm',
  'Cable Management',
  'Lighting',
  'Charging',
];

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Exclude<Category, 'Semua'>;
  materialShort: string;
  price: number;
  image: ImageSourcePropType;
  alt: string;
  dimensions: string;
  weight: string;
  finish: string;
  inBox: string[];
  description: string;
}

export interface BundleItem {
  name: string;
  price: number;
}

export interface BundleKit {
  id: string;
  code: string;
  deskFit: string;
  name: string;
  description: string;
  items: BundleItem[];
  regularPrice: number;
  bundlePrice: number;
  savings: number;
  theme: 'light' | 'dark';
  image: ImageSourcePropType;
  alt: string;
}

export interface MaterialSpec {
  number: string;
  title: string;
  description: string;
  image: ImageSourcePropType;
  alt: string;
  specs: { label: string; value: string }[];
}

export const HERO_IMAGE = require('../../assets/images/hero-setup.jpg');

export const HERO_COMBO = {
  id: 'hero-set-gl01',
  sku: 'GL-SET-01',
  name: 'Set Alu Shelf Riser 110 + Merino Mat 900',
  category: 'Stand & Arm' as const,
  price: 1850000,
  dimensions: '1100 x 235 x 115 mm',
  material: 'Aluminium 6061 + Wol Merino 4 mm',
  image: HERO_IMAGE,
};

export const PRODUCTS: Product[] = [
  {
    id: 'merino-desk-mat-900',
    sku: 'GL-DM-900',
    name: 'Merino Desk Mat 900',
    category: 'Desk Mat',
    materialShort: 'Felt wol merino 4 mm, alas karet alami',
    price: 489000,
    image: require('../../assets/images/prod-merino-mat-900.jpg'),
    alt: 'Merino Desk Mat 900 abu antrasit dengan keyboard dan mouse di atas meja kerja',
    dimensions: '900 x 400 x 5,2 mm',
    weight: '680 g',
    finish: 'Anthracite Merino Felt',
    inBox: ['1x Merino Desk Mat 900', '1x Kartu perawatan serat wol'],
    description:
      'Alas meja berukuran penuh dari felt wol merino padat 4 mm dengan lapisan bawah karet alami 1,2 mm. Meredam getaran keyboard mekanikal dan menjaga posisi mouse tetap stabil.',
  },
  {
    id: 'compact-felt-pad-650',
    sku: 'GL-DM-650',
    name: 'Compact Felt Pad 650',
    category: 'Desk Mat',
    materialShort: 'Felt wol merino 4 mm, potongan tepi rata',
    price: 349000,
    image: require('../../assets/images/prod-felt-pad-650.jpg'),
    alt: 'Compact Felt Pad 650 terpasang rapi di depan rak monitor pada meja kerja putih',
    dimensions: '650 x 320 x 5,2 mm',
    weight: '420 g',
    finish: 'Charcoal Felt + Natural Rubber',
    inBox: ['1x Compact Felt Pad 650', '1x Tabung simpan karton tebal'],
    description:
      'Ukuran ringkas untuk meja 100 hingga 120 cm atau keyboard layout 65% hingga 75%. Permukaan wol halus tanpa jahitan menonjol di tepi pergelangan.',
  },
  {
    id: 'alu-shelf-riser-110',
    sku: 'GL-ST-110',
    name: 'Alu Shelf Riser 110',
    category: 'Stand & Arm',
    materialShort: 'Aluminium CNC 6061, beban maks 20 kg',
    price: 1490000,
    image: require('../../assets/images/prod-alu-shelf-110.jpg'),
    alt: 'Alu Shelf Riser 110 hitam matte menopang monitor utama dan dudukan laptop samping',
    dimensions: '1100 x 235 x 115 mm',
    weight: '4,2 kg',
    finish: 'Anodized Matte Black + Ash Veneer Top',
    inBox: ['1x Dek utama 110 cm', '2x Kaki aluminium CNC', '1x Kunci L M4 dan baut'],
    description:
      'Rak monitor dua tingkat untuk mengangkat layar sejajar pandangan mata sekaligus menyimpan keyboard, buku catatan, atau audio interface di kolong meja.',
  },
  {
    id: 'monitor-arm-s1',
    sku: 'GL-AR-001',
    name: 'Gas-Spring Monitor Arm S1',
    category: 'Stand & Arm',
    materialShort: 'Lengan aluminium cor, VESA 75/100',
    price: 1150000,
    image: require('../../assets/images/prod-monitor-arm-s1.jpg'),
    alt: 'Gas-Spring Monitor Arm S1 abu metalik terpasang di tepi meja kayu dengan jalur kabel tersembunyi',
    dimensions: 'Jangkauan 520 mm, tinggi maks 460 mm',
    weight: '3,1 kg',
    finish: 'Bead-Blast Space Grey',
    inBox: ['1x Lengan gas-spring S1', '1x Penjepit C-clamp 10-80 mm', '1x Kit sekrup VESA'],
    description:
      'Lengan monitor tunggal berpegas gas untuk layar 17 hingga 34 inci (2 sampai 12 kg). Dilengkapi kanal kabel tertutup di sepanjang lengan bawah.',
  },
  {
    id: 'magnetic-cable-channel',
    sku: 'GL-CM-012',
    name: 'Magnetic Cable Channel',
    category: 'Cable Management',
    materialShort: 'Rel baja powder-coat, 4 klip magnet N52',
    price: 420000,
    image: require('../../assets/images/prod-magnetic-channel.jpg'),
    alt: 'Klip kabel magnetik hitam matte menahan kabel USB-C pada tepi rak meja',
    dimensions: '480 x 32 x 24 mm',
    weight: '540 g',
    finish: 'Matte Black Powder-Coat',
    inBox: ['1x Rel baja magnetik', '4x Klip kabel neodymium N52', '2x Sekrup dan perekat 3M VHB'],
    description:
      'Menahan kabel pengisi daya USB-C dan MagSafe tepat di tepi meja atau kolong rak monitor sehingga konektor tidak jatuh ke lantai saat dilepas.',
  },
  {
    id: 'under-desk-tray-600',
    sku: 'GL-CM-600',
    name: 'Under-Desk Tray 600',
    category: 'Cable Management',
    materialShort: 'Baki baja 1,5 mm, pasang tanpa bor',
    price: 385000,
    image: require('../../assets/images/prod-underdesk-tray.jpg'),
    alt: 'Under-Desk Tray 600 baja hitam matte dengan penjepit atas untuk manajemen stopkontak',
    dimensions: '600 x 145 x 110 mm',
    weight: '2,1 kg',
    finish: 'Matte Black SPCC Steel',
    inBox: ['1x Baki kabel 600 mm', '2x Braket penjepit berpelindung silikon', '5x Pengikat kabel velcro'],
    description:
      'Menampung stopkontak 6 lubang dan adaptor daya laptop secara tersembunyi di bawah daun meja. Celah belakang memudahkan jalur keluar kabel ke monitor.',
  },
  {
    id: 'monitor-bar-l2',
    sku: 'GL-LT-002',
    name: 'Asymmetric Monitor Bar L2',
    category: 'Lighting',
    materialShort: 'LED Ra97, dimmer putar nirkabel',
    price: 890000,
    image: require('../../assets/images/prod-monitor-bar-l2.jpg'),
    alt: 'Asymmetric Monitor Bar L2 hitam matte lengkap dengan kontrol putar nirkabel',
    dimensions: '460 x 24 mm (panjang batang lampu)',
    weight: '620 g',
    finish: 'Anodized Aluminum Black',
    inBox: ['1x Batang lampu L2', '1x Penjepit penyeimbang', '1x Dimmer putar nirkabel', '1x Kabel USB-C 1,5 m'],
    description:
      'Optik asimetris mengarahkan cahaya 45 derajat ke bidang meja tanpa menyinari panel layar. Suhu warna dapat diatur antara 2700K hingga 6500K.',
  },
  {
    id: 'gan-desktop-hub-200w',
    sku: 'GL-CH-200',
    name: 'GaN Desktop Hub 200W',
    category: 'Charging',
    materialShort: '6 port USB-C PD 3.1, dudukan vertikal',
    price: 1290000,
    image: require('../../assets/images/prod-gan-hub-140w.jpg'),
    alt: 'GaN Desktop Hub 200W abu metalik dengan enam port USB-C PD pada dudukan vertikal',
    dimensions: '105 x 105 x 35 mm',
    weight: '615 g',
    finish: 'Brushed Space Grey Housing',
    inBox: ['1x Unit GaN Hub 200W', '1x Dudukan vertikal anti-selip', '1x Kabel daya AC 1,8 m'],
    description:
      'Satu pusat daya untuk laptop kerja, tablet, ponsel, dan aksesori meja secara bersamaan. Port PD1 mendukung keluaran tunggal hingga 140W.',
  },
];

export const BUNDLES: BundleKit[] = [
  {
    id: 'bundle-deep-work',
    code: 'KIT 01',
    deskFit: 'MEJA 120-160 CM',
    name: 'The Deep Work Kit',
    description:
      'Untuk pekerja jarak jauh dan penulis yang membutuhkan bidang meja luas, pencahayaan tanpa pantulan layar, dan ruang simpan rapi di bawah monitor.',
    items: [
      { name: 'Alu Shelf Riser 110', price: 1490000 },
      { name: 'Merino Desk Mat 900', price: 489000 },
      { name: 'Asymmetric Monitor Bar L2', price: 890000 },
      { name: 'Magnetic Cable Channel', price: 420000 },
    ],
    regularPrice: 3289000,
    bundlePrice: 2890000,
    savings: 399000,
    theme: 'light',
    image: require('../../assets/images/bundle-deep-work.jpg'),
    alt: 'Paket The Deep Work Kit lengkap dengan rak monitor hitam, alas meja, dan tata kabel rapi',
  },
  {
    id: 'bundle-coder-kit',
    code: 'KIT 02',
    deskFit: 'MEJA 100-140 CM',
    name: 'Minimalist Coder Kit',
    description:
      'Untuk pengembang perangkat lunak yang mengandalkan posisi layar fleksibel, pengisian daya multi-perangkat 200W di meja, serta baki kabel tanpa bor.',
    items: [
      { name: 'Gas-Spring Monitor Arm S1', price: 1150000 },
      { name: 'Compact Felt Pad 650', price: 349000 },
      { name: 'GaN Desktop Hub 200W', price: 1290000 },
      { name: 'Under-Desk Tray 600', price: 385000 },
    ],
    regularPrice: 3174000,
    bundlePrice: 2790000,
    savings: 384000,
    theme: 'dark',
    image: require('../../assets/images/bundle-coder-kit.jpg'),
    alt: 'Detail paket Minimalist Coder Kit dengan laci organizer, keyboard, dan jalur kabel tersembunyi',
  },
];

export const MATERIAL_SPECS: MaterialSpec[] = [
  {
    number: '01',
    title: 'CNC Aluminum 6061',
    description:
      'Rangka rak monitor dan dudukan aksesori dibentuk dari billet aluminium 6061-T6 melalui mesin CNC 5-axis. Permukaan melewati proses bead-blast 180 grit lalu anodisasi matte 15 mikron agar tahan gores harian dan tidak memantulkan cahaya lampu kerja.',
    image: require('../../assets/images/spec-cnc-aluminum.jpg'),
    alt: 'Foto makro blok aluminium CNC 6061 anodized hitam matte dengan potongan sudut presisi',
    specs: [
      { label: 'Ketebalan Pelat', value: '4,0 mm' },
      { label: 'Toleransi Dimensi', value: '+/- 0,1 mm' },
      { label: 'Beban Statis', value: 'Maks 20 kg' },
    ],
  },
  {
    number: '02',
    title: 'Merino Wool Felt 4mm',
    description:
      'Serat wol merino berkepadatan 1.400 g/m2 yang dipress padat setebal 4 mm, direkatkan pada alas karet alami 1,2 mm. Bahan ini meredam getaran keyboard mekanikal, menjaga pergelangan tetap hangat, dan mencegah mat bergeser saat mouse bergerak cepat.',
    image: require('../../assets/images/spec-merino-wool.jpg'),
    alt: 'Foto dekat tekstur Merino Wool Felt 4 mm abu antrasit dengan potongan tepi rata',
    specs: [
      { label: 'Ketebalan Total', value: '5,2 mm' },
      { label: 'Kepadatan Wol', value: '1.400 g/m2' },
      { label: 'Lapisan Bawah', value: 'Karet Alami 1,2 mm' },
    ],
  },
  {
    number: '03',
    title: 'Modular Magnetic Cable Channel',
    description:
      'Rel baja canai dingin 1,5 mm dengan lapisan powder-coat matte dan slot ventilasi memanjang untuk membuang panas adaptor daya. Klip magnet neodymium N52 dapat digeser sepanjang rel tanpa membuka sekrup atau merusak papan meja kayu.',
    image: require('../../assets/images/spec-cable-channel.jpg'),
    alt: 'Saluran kabel baja berlubang ventilasi terpasang rapi di kolong meja kerja',
    specs: [
      { label: 'Material Rel', value: 'Baja SPCC 1,5 mm' },
      { label: 'Klip Pengikat', value: 'Neodymium N52' },
      { label: 'Kapasitas Jalur', value: 'Hingga 8 Kabel' },
    ],
  },
];

export async function fetchCatalogProducts(shouldFail = false): Promise<Product[]> {
  await new Promise((resolve) => setTimeout(resolve, 160));
  if (shouldFail) {
    throw new Error('Gagal memuat data katalog lokal.');
  }
  return PRODUCTS;
}
