import Database from "better-sqlite3";

const db = new Database("indeks.db");

const articles = db.prepare("SELECT id, title, category FROM articles").all();

const generateLongContent = (title: string, category: string) => {
  return `
# ${title}

Dalam era industri modern, pemahaman mendalam mengenai material dasar dan proses aplikasinya menjadi kunci utama efisiensi operasional. Artikel ini akan membahas secara komprehensif mengenai **${title}**, mengeksplorasi setiap aspek teknis, manfaat, tantangan, serta inovasi terbaru yang relevan dengan sektor **${category}**.

## 1. Pendahuluan dan Konteks Industri

Industri saat ini menghadapi tekanan yang belum pernah terjadi sebelumnya untuk meningkatkan efisiensi sekaligus mematuhi standar lingkungan yang semakin ketat. Dalam konteks ini, material seperti kalsium hidroksida (hydrated lime) dan kalsium oksida (quicklime) memainkan peran yang sangat strategis. Penggunaan material berkualitas tinggi tidak hanya memastikan kelancaran proses produksi tetapi juga meminimalisir dampak negatif terhadap lingkungan.

Pemahaman yang komprehensif tentang sifat fisik dan kimia dari material ini sangat penting. Misalnya, tingkat reaktivitas, ukuran partikel, dan kemurnian kimia secara langsung mempengaruhi hasil akhir dari proses industri, baik itu dalam pengolahan air, produksi baja, maupun manufaktur kertas.

## 2. Analisis Teknis Mendalam

### 2.1. Mekanisme Reaksi Kimia
Proses yang melibatkan material ini seringkali bergantung pada reaksi kimia yang kompleks. Reaksi netralisasi, presipitasi, dan koagulasi adalah beberapa contoh utama di mana kapur menunjukkan keunggulannya. 
- **Netralisasi:** Kemampuan kapur untuk menetralkan asam kuat menjadikannya pilihan utama dalam pengolahan limbah cair.
- **Presipitasi:** Dalam penghilangan logam berat, kapur bereaksi membentuk hidroksida logam yang tidak larut, yang kemudian dapat dipisahkan secara fisik.
- **Koagulasi:** Sifat alkalin dari kapur membantu destabilisasi partikel koloid, memfasilitasi pembentukan flok yang lebih besar dan mudah mengendap.

### 2.2. Parameter Kualitas Kritis
Kualitas material sangat menentukan efisiensi proses. Beberapa parameter kritis yang harus diperhatikan meliputi:
- **Kadar Kalsium Aktif (Available CaO/Ca(OH)2):** Menentukan daya reaktif material.
- **Kandungan Impuritas (Silika, Besi, Magnesium):** Impuritas yang tinggi dapat menyebabkan masalah operasional seperti pembentukan kerak (scaling) atau kontaminasi produk akhir.
- **Distribusi Ukuran Partikel (Particle Size Distribution):** Mempengaruhi laju pelarutan dan reaktivitas secara keseluruhan.

## 3. Aplikasi Praktis dan Studi Kasus

Penerapan teori ke dalam praktik seringkali menghadirkan tantangan tersendiri. Namun, dengan pemahaman yang tepat, optimalisasi proses dapat dicapai.

### 3.1. Optimalisasi Dosis
Penentuan dosis yang tepat adalah kunci untuk menghindari pemborosan material dan mencegah masalah sekunder seperti pH yang terlalu tinggi (over-alkalization). Penggunaan sistem kontrol otomatis (pH controller) yang terintegrasi dengan pompa dosing sangat direkomendasikan.

### 3.2. Penanganan dan Penyimpanan (Handling & Storage)
Material seperti quicklime sangat reaktif terhadap kelembaban udara (higroskopis) dan dapat menghasilkan panas yang signifikan saat bereaksi dengan air. Oleh karena itu, sistem penyimpanan yang kedap udara (silo) dan prosedur penanganan yang aman sangat mutlak diperlukan. Hydrated lime, meskipun lebih stabil, tetap memerlukan penyimpanan yang kering untuk mencegah penggumpalan (caking).

## 4. Tantangan dan Solusi Inovatif

Setiap industri menghadapi tantangan unik dalam mengaplikasikan material ini. Beberapa tantangan umum meliputi:
- **Pembentukan Kerak (Scaling):** Penumpukan kalsium karbonat pada pipa dan peralatan dapat mengurangi efisiensi aliran dan perpindahan panas. Solusinya melibatkan kontrol pH yang ketat dan penggunaan antiscalant jika diperlukan.
- **Pengelolaan Lumpur (Sludge Management):** Proses presipitasi menghasilkan lumpur (sludge) dalam jumlah besar yang harus dikelola dan dibuang dengan benar. Inovasi dalam teknologi dewatering (seperti filter press atau centrifuge) membantu mengurangi volume lumpur secara signifikan.

## 5. Aspek Keberlanjutan dan Lingkungan

Dalam lanskap industri saat ini, keberlanjutan bukan lagi sekadar pilihan, melainkan keharusan. Penggunaan kapur yang efisien berkontribusi langsung pada pencapaian target keberlanjutan perusahaan.

- **Pengurangan Jejak Karbon:** Meskipun produksi kapur menghasilkan emisi CO2, penggunaannya dalam proses seperti *Carbon Capture and Storage* (CCS) atau stabilisasi limbah B3 memberikan manfaat lingkungan yang jauh lebih besar.
- **Ekonomi Sirkular:** Limbah dari satu proses industri (misalnya, lumpur kapur dari pabrik kertas) dapat dimanfaatkan kembali sebagai bahan baku di industri lain (misalnya, industri semen atau pertanian), menciptakan siklus ekonomi yang tertutup.

## 6. Kesimpulan dan Rekomendasi

Sebagai kesimpulan, pemahaman yang komprehensif mengenai **${title}** sangat krusial bagi para profesional di sektor **${category}**. PT Indeks Industri Indonesia berkomitmen untuk tidak hanya menyediakan produk berkualitas tinggi tetapi juga dukungan teknis yang diperlukan untuk memastikan kesuksesan operasional pelanggan kami.

Kami merekomendasikan evaluasi berkala terhadap proses operasional Anda untuk mengidentifikasi area-area di mana efisiensi dapat ditingkatkan melalui optimalisasi penggunaan material. Tim ahli kami selalu siap membantu Anda dalam melakukan audit proses dan memberikan rekomendasi yang disesuaikan dengan kebutuhan spesifik industri Anda.
  `;
};

const updateStmt = db.prepare("UPDATE articles SET content = ? WHERE id = ?");

db.transaction(() => {
  for (const article of articles) {
    const newContent = generateLongContent(article.title, article.category);
    updateStmt.run(newContent, article.id);
  }
})();

console.log("Successfully updated all articles with long content.");
