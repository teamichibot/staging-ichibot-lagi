
/**
 * The four packaged products, in the order they are shown.
 *
 * Hardcoded for phase 1. Phase 2 moves this to Supabase so the admin panel can
 * edit it; the shape here is what that query has to return.
 *
 * `deploymentTime` is a brief open item — deliberately left as a placeholder
 * rather than guessed, because it is a promise made to a customer.
 */
export type Product = {
  key: 'energy' | 'vision' | 'equip' | 'plant' | 'custom'
  /** URL of the product's own page: /products/<slug> (and /id/products/<slug>). */
  slug: string
  name: string
  desc: string
  included: string
  /** Label above the client list: real deployments vs a running pilot. */
  proofLabel: string
  proof: string[]
  deploymentTime: string
  /**
   * A real screenshot of the product's own dashboard. Where one exists it
   * replaces `mock` entirely — the brief's open item is to get rid of the
   * mockups, not to decorate them.
   */
  screenshot?: ImageMetadata
  /**
   * A dashboard rebuilt in HTML instead of a screenshot: crisp at any size and
   * follows the site theme. Takes precedence over `screenshot`.
   */
  replica?: 'energy' | 'equipment' | 'plantation' | 'vision' | 'custom'
  /** External page for "Learn more"; replaces the on-site product page. */
  href?: string
  /** Label for the panel's WhatsApp button; defaults to Request a demo. */
  cta?: string
  /** Illustrative fallback, used only until a real screenshot exists. */
  mock: {
    top: string
    metrics: [value: string, label: string][]
    line: number[]
  }
}

export const products: Product[] = [
  {
    key: 'vision',
    slug: 'netra-box',
    name: 'NETRA Box',
    desc: 'Not just recording, understanding. A real AI device that plugs into the CCTV you already have and turns it into visitor counts, alerts and reports. Nine ready-made detections, video stays at your site.',
    included: 'NETRA Box (Starter: 5 cameras, Advance: 15 cameras), 9 ready-made detections, NETRA Online dashboard',
    proofLabel: 'Proven at',
    proof: ['Pertamina: PPE detection', 'Pertamina: PPE and oil spill detection'],
    href: 'https://netra.ichibot.id',
    deploymentTime: 'Live in [X] weeks',
    replica: 'vision',
    mock: {
      top: 'Gate 3, CCTV-07',
      metrics: [['97%', 'PPE compliance'], ['2', 'Violations today'], ['12', 'Cameras']],
      line: [20, 22, 18, 24, 20, 26, 22, 18, 20, 16, 22, 18],
    },
  },
  {
    key: 'energy',
    slug: 'smart-energy-monitoring',
    name: 'Smart energy monitoring',
    desc: 'See kWh, peak load and power quality per transformer, panel and line, in real time.',
    included: 'Power meters, edge gateway, energy dashboard template',
    proofLabel: 'Proven at',
    proof: ['Toyota Indonesia: 2 MVA transformer', 'Penerbit Erlangga: electricity substation'],
    deploymentTime: 'Live in [X] weeks',
    replica: 'energy',
    mock: {
      top: 'Main panel, Plant 1',
      metrics: [['412', 'kWh today'], ['1.8 MW', 'Peak load'], ['0.97', 'Power factor']],
      line: [60, 52, 58, 40, 46, 30, 36, 24, 34, 28, 20, 26],
    },
  },
  {
    key: 'equip',
    slug: 'smart-equipment-monitoring',
    name: 'Smart equipment monitoring',
    desc: 'Track pressure, temperature, vibration and status of compressors, pumps and vehicles before they fail.',
    included: 'Retrofit sensors, PLC integration, condition alerts',
    proofLabel: 'Proven at',
    proof: [
      'Toyota Indonesia: Kaeser compressor',
      'Pertamina: vehicle tilt and pitch',
      'PT Garam: main pump automation',
    ],
    deploymentTime: 'Live in [X] weeks',
    replica: 'equipment',
    mock: {
      top: 'Compressor ES300',
      metrics: [['7.2 bar', 'Pressure'], ['68 °C', 'Temperature'], ['2.1 mm/s', 'Vibration']],
      line: [40, 42, 38, 44, 40, 46, 42, 50, 48, 56, 52, 60],
    },
  },
  {
    key: 'plant',
    slug: 'smart-plantation-system',
    name: 'Smart plantation system',
    desc: 'Solar-powered soil monitoring over LoRa for large oil palm plantations with no grid or signal.',
    included: 'Solar sensor nodes, LoRa gateway, soil dashboard',
    proofLabel: 'Pilot running at',
    proof: ['Oil palm plantation, on-going'],
    deploymentTime: 'Pilot',
    replica: 'plantation',
    mock: {
      top: 'Block A-12',
      metrics: [['32%', 'Soil moisture'], ['5.6', 'Soil pH'], ['48', 'Nodes online']],
      line: [50, 48, 46, 44, 40, 38, 36, 50, 48, 46, 44, 42],
    },
  },
  {
    key: 'custom',
    slug: 'custom',
    name: 'Custom',
    desc: 'Discuss a product built for your specific purpose, from the sensors on your machines to the dashboard your team uses.',
    included: 'Site survey, system design, hardware, software and integration',
    proofLabel: 'Built for',
    proof: [],
    deploymentTime: 'Scoped after the site survey',
    replica: 'custom',
    cta: 'Discuss your project',
    mock: { top: '', metrics: [], line: [] },
  },
]

/** Bahasa Indonesia copy, keyed by product; everything not listed is shared. */
const productsId: Record<Product['key'], Partial<Product>> = {
  energy: {
    name: 'Smart energy monitoring',
    desc: 'Pantau kWh, beban puncak, dan kualitas daya per trafo, panel, dan lini secara real-time.',
    included: 'Power meter, edge gateway, template dashboard energi',
    proofLabel: 'Terbukti di',
    proof: ['Toyota Indonesia: trafo 2 MVA', 'Penerbit Erlangga: gardu listrik'],
    deploymentTime: 'Aktif dalam [X] minggu',
  },
  equip: {
    name: 'Smart equipment monitoring',
    desc: 'Pantau tekanan, suhu, getaran, dan status kompresor, pompa, serta kendaraan sebelum terjadi kerusakan.',
    included: 'Sensor retrofit, integrasi PLC, peringatan kondisi',
    proofLabel: 'Terbukti di',
    proof: ['Toyota Indonesia: kompresor Kaeser', 'Pertamina: kemiringan dan pitch kendaraan', 'PT Garam: otomasi pompa utama'],
    deploymentTime: 'Aktif dalam [X] minggu',
  },
  plant: {
    name: 'Smart plantation system',
    desc: 'Pemantauan tanah bertenaga surya melalui LoRa untuk perkebunan kelapa sawit luas tanpa listrik atau sinyal.',
    included: 'Node sensor surya, gateway LoRa, dashboard tanah',
    proofLabel: 'Pilot berjalan di',
    proof: ['Perkebunan kelapa sawit, sedang berjalan'],
  },
  vision: {
    name: 'NETRA Box',
    desc: 'Tak sekadar merekam, tapi memahami. Perangkat AI nyata yang tersambung ke CCTV yang sudah ada dan mengubahnya menjadi hitungan pengunjung, peringatan, dan laporan. Sembilan deteksi siap pakai, video tetap di lokasi Anda.',
    included: 'NETRA Box (Starter: 5 kamera, Advance: 15 kamera), 9 deteksi siap pakai, dashboard NETRA Online',
    proofLabel: 'Terbukti di',
    proof: ['Pertamina: deteksi APD', 'Pertamina: deteksi APD dan tumpahan minyak'],
    deploymentTime: 'Aktif dalam [X] minggu',
  },
  custom: {
    name: 'Custom',
    desc: 'Diskusikan produk yang dibangun khusus untuk kebutuhan Anda, dari sensor di mesin hingga dashboard yang dipakai tim Anda.',
    included: 'Survei lokasi, desain sistem, hardware, software, dan integrasi',
    proofLabel: 'Dibangun untuk',
    deploymentTime: 'Ditentukan setelah survei lokasi',
    cta: 'Diskusikan proyek Anda',
  },
}

/** The products with their copy in the given language. */
export const productsFor = (lang: 'en' | 'id'): Product[] =>
  lang === 'id' ? products.map((p) => ({ ...p, ...productsId[p.key] })) : products

/** The product whose page lives at /products/<slug>, in the given language. */
export const productBySlug = (slug: string, lang: 'en' | 'id'): Product | undefined =>
  productsFor(lang).find((p) => p.slug === slug)
