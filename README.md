# Dashboard Lagu Populer TikTok 2026

## Judul dan Tujuan Dashboard
**Dashboard Lagu Populer TikTok 2026** menyajikan karakteristik lagu populer di TikTok yang dibuat pada 2026: waktu dibuat, wilayah, bahasa, durasi, dan jumlah pemakaiannya dalam video.

## Sumber dan Deskripsi Dataset
Dataset: **TikTok Popular & Trending Songs 2026** dari tikultra melalui Kaggle.
https://www.kaggle.com/datasets/tikultra/tiktok-popular-and-trending-songs-2026

Berkas berisi 2.500 lagu. Sebanyak 1.391 lagu tidak memiliki tanggal. Dashboard memakai 241 lagu yang tercatat dibuat pada 1 Januari–22 November 2026.

## Penjelasan Visualisasi

### 1. Line Chart: Jumlah Lagu per Bulan

![1. Line Chart: Jumlah Lagu per Bulan](line.png)

Grafik garis ini menunjukkan perubahan jumlah lagu populer berdasarkan bulan dibuatnya pada 2026. Dari Januari sampai November, jumlahnya berturut-turut 21, 26, 18, 27, 30, 32, 20, 9, 25, 19, dan 14 lagu. Jumlah terbanyak terdapat pada Juni (32 lagu), sedangkan paling sedikit pada Agustus (9 lagu), lalu naik kembali pada September (25 lagu). Angka November hanya mencakup sampai tanggal 22, sehingga tidak bisa dibandingkan langsung dengan bulan lain.

### 2. Bar Chart: 10 Wilayah Teratas

![2. Bar Chart: 10 Wilayah Teratas](bar.png)

Grafik batang ini membandingkan jumlah lagu populer di sepuluh wilayah teratas. Amerika Serikat berada di posisi pertama dengan 83 lagu (34,4%), diikuti Indonesia 22 lagu (9,1%), Britania Raya 19, Filipina 15, Jerman 13, Nigeria 10, Brasil 9, Meksiko 7, Kanada 7, dan Jepang 6. Indonesia, yang ditandai dengan garis tepi hitam, menempati peringkat kedua, meskipun jumlahnya masih jauh di bawah Amerika Serikat.

### 3. Pie Chart: Komposisi Bahasa

![3. Pie Chart: Komposisi Bahasa](pie.png)

Diagram lingkaran ini menunjukkan porsi tiap kelompok bahasa dari 241 lagu. Bahasa Inggris paling dominan dengan 129 lagu (53,5%), disusul lagu tanpa vokal sebanyak 50 (20,7%). Sisanya terdiri atas bahasa lainnya 25 (10,4%), tidak teridentifikasi 18 (7,5%), Spanyol 7 (2,9%), Portugis 6 (2,5%), dan Indonesia 6 (2,5%). Hal ini menunjukkan bahwa lebih dari separuh lagu pada data ini berbahasa Inggris.

### 4. Scatter Plot: Durasi dan Jumlah Pemakaian

![4. Scatter Plot: Durasi dan Jumlah Pemakaian](scatter.png)

Diagram sebar ini memperlihatkan hubungan antara durasi lagu dan jumlah video yang memakainya, dengan satu titik mewakili satu lagu dan sumbu vertikal berskala logaritmik. Sebanyak 30 lagu dipakai pada lebih dari 1 juta video, 84 lagu pada 300 ribu sampai 1 juta video, dan 127 lagu pada kurang dari 300 ribu video. Pemakaian tertinggi mencapai sekitar 42,8 juta video pada lagu berdurasi 46 detik. Koefisien korelasi sebesar -0,02 menunjukkan hampir tidak ada hubungan linear, sehingga panjang lagu tidak berkaitan jelas dengan seberapa sering lagu tersebut dipakai.

### 5. Bar Chart: Durasi Lagu

![5. Bar Chart: Durasi Lagu](durasi.png)

Grafik batang ini mengelompokkan lagu populer berdasarkan durasinya. Rentang 31–60 detik paling banyak dengan 101 lagu (41,9%), diikuti 16–30 detik sebanyak 74 (30,7%), lebih dari 60 detik 41 (17,0%), dan 1–15 detik 25 (10,4%). Dengan demikian, sebagian besar lagu populer pada data ini berdurasi 16 sampai 60 detik.

## Link Deployment Aplikasi
[(Dashboard Lagu Populer TikTok 2026)](https://dashboardlagupopulertiktok2026.vercel.app)
