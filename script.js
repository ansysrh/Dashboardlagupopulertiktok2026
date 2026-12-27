const fmt = n => n.toLocaleString('id-ID');
const wilayah = new Intl.DisplayNames(['id'], { type: 'region' });
// gradasi biru dari tua sampai muda
const gradasi = n => Array.from({ length: n }, (_, i) => `hsl(212, 90%, ${14 + i * 68 / (n - 1)}%)`);

document.getElementById('kartu').innerHTML = [
  ['Lagu populer 2026', fmt(DATA.total)],
  ['Median pemakaian di video', fmt(DATA.median)],
  ['Lagu dari Indonesia', fmt(DATA.indonesia)]
].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');

const sumbu = text => ({ title: { display: true, text } });
const buat = (id, type, data, options = {}) =>
  new Chart(id, { type, data, options: { maintainAspectRatio: false, ...options } });
const polos = { legend: { display: false } };
const bawah = { legend: { position: 'bottom' } };
const namaBulan = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

const bulan = Object.keys(DATA.bulan);
buat('garis', 'line',
  {
    labels: bulan.map(b => namaBulan[b - 1]),
    datasets: [{
      label: 'Lagu', data: Object.values(DATA.bulan), borderColor: '#08519c',
      backgroundColor: gradasi(bulan.length), pointRadius: 7
    }]
  },
  { plugins: polos, scales: { x: sumbu('Bulan dibuat (2026)'), y: { ...sumbu('Jumlah lagu'), beginAtZero: true } } });

const kode = Object.keys(DATA.negara);
buat('batang', 'bar',
  {
    labels: kode.map(k => wilayah.of(k)),
    datasets: [{
      label: 'Lagu', data: Object.values(DATA.negara), backgroundColor: gradasi(kode.length),
      borderColor: '#000', borderWidth: kode.map(k => k === 'ID' ? 3 : 0)
    }]
  },
  { plugins: polos, scales: { x: sumbu('Wilayah'), y: sumbu('Jumlah lagu') } });

buat('pai', 'pie',
  {
    labels: Object.keys(DATA.bahasa),
    datasets: [{ data: Object.values(DATA.bahasa), backgroundColor: gradasi(Object.keys(DATA.bahasa).length) }]
  },
  { plugins: bawah });

const kelompok = [
  ['Dipakai di atas 1 juta video', 'hsl(212, 90%, 14%)', y => y > 1],
  ['300 ribu sampai 1 juta', 'hsl(212, 90%, 42%)', y => y >= 0.3 && y <= 1],
  ['Di bawah 300 ribu', 'hsl(212, 90%, 72%)', y => y < 0.3]
];
buat('sebar', 'scatter',
  {
    datasets: kelompok.map(([label, warna, cocok]) => ({
      label, data: DATA.titik.filter(t => cocok(t.y)), backgroundColor: warna
    }))
  },
  {
    plugins: bawah, scales: {
      x: sumbu('Durasi (detik)'),
      y: { ...sumbu('Pemakaian (juta video, skala log)'), type: 'logarithmic' }
    }
  });

const durasi = Object.values(DATA.durasi);
const urut = [...durasi].sort((a, b) => b - a);
buat('durasi', 'bar',
  {
    labels: Object.keys(DATA.durasi),
    datasets: [{
      label: 'Lagu', data: durasi,
      backgroundColor: durasi.map(v => gradasi(durasi.length)[urut.indexOf(v)])
    }]
  },
  { plugins: polos, scales: { x: sumbu('Durasi'), y: sumbu('Jumlah lagu') } });
