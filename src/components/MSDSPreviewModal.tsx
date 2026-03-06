import React, { useRef } from 'react';
import { X, Download, Printer } from 'lucide-react';
import { cn } from '../lib/utils';

interface MSDSPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  productName: string;
}

export const MSDSPreviewModal: React.FC<MSDSPreviewModalProps> = ({ isOpen, onClose, productName }) => {
  const printRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm p-4 md:p-8">
      <div className="bg-white dark:bg-slate-950 w-full max-w-5xl h-full max-h-[90vh] flex flex-col rounded-none shadow-2xl border border-slate-200 dark:border-slate-800 animate-in fade-in zoom-in-95 duration-300">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Material Safety Data Sheet (MSDS)</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{productName}</p>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              <Printer size={16} />
              <span className="hidden sm:inline">Print / Download PDF</span>
            </button>
            <button 
              onClick={onClose}
              className="p-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 bg-slate-50 dark:bg-slate-900" id="msds-printable-area">
          <div 
            ref={printRef}
            className="max-w-4xl mx-auto bg-white dark:bg-slate-950 p-10 md:p-16 shadow-sm border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200"
          >
            {/* MSDS Document Styling specifically for print and preview */}
            <div className="print:text-black print:bg-white">
              <div className="text-center mb-12 border-b-2 border-slate-900 dark:border-slate-100 pb-6">
                <h1 className="text-3xl font-black uppercase tracking-widest mb-2">Material Safety Data Sheet</h1>
                <h2 className="text-xl font-bold text-blue-600 dark:text-blue-400">{productName}</h2>
                <p className="text-sm mt-4 font-mono">PT Indeks Industri Indonesia</p>
              </div>

              <div className="space-y-8 text-sm leading-relaxed">
                
                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">1. Identifikasi Produk dan Perusahaan</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pl-4">
                    <div className="font-semibold">Nama Produk:</div><div className="md:col-span-2">{productName}</div>
                    <div className="font-semibold">Sinonim:</div>
                    <div className="md:col-span-2">
                      {productName.toLowerCase().includes('hydrated') ? 'Kalsium Hidroksida, Slaked Lime, Calcium Hydrate' : 'Kalsium Oksida, Burnt Lime, Unslaked Lime'}
                    </div>
                    <div className="font-semibold">Rumus Kimia:</div>
                    <div className="md:col-span-2">
                      {productName.toLowerCase().includes('hydrated') ? 'Ca(OH)2' : 'CaO'}
                    </div>
                    <div className="font-semibold">Pemasok:</div><div className="md:col-span-2">PT Indeks Industri Indonesia<br/>Jakarta, Indonesia</div>
                    <div className="font-semibold">Telepon Darurat:</div><div className="md:col-span-2">+62 821 1972 3498</div>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">2. Identifikasi Bahaya</h3>
                  <div className="pl-4 space-y-2">
                    <p><strong>Klasifikasi GHS:</strong></p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Kerusakan Mata Serius / Iritasi Mata - Kategori 1</li>
                      <li>Iritasi Kulit - Kategori 2</li>
                      <li>Toksisitas Sistemik Sasaran Spesifik (Paparan Tunggal) - Kategori 3 (Iritasi Saluran Pernapasan)</li>
                    </ul>
                    <p className="mt-4"><strong>Pernyataan Bahaya:</strong></p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Menyebabkan iritasi kulit.</li>
                      <li>Menyebabkan kerusakan mata yang serius.</li>
                      <li>Dapat menyebabkan iritasi pernapasan.</li>
                      {!productName.toLowerCase().includes('hydrated') && (
                        <li className="text-red-600 font-bold">Bereaksi hebat dengan air menghasilkan panas tinggi (Eksotermik).</li>
                      )}
                    </ul>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">3. Komposisi / Informasi Bahan</h3>
                  <table className="w-full text-left border-collapse mt-2">
                    <thead>
                      <tr className="border-b-2 border-slate-300 dark:border-slate-700">
                        <th className="py-2 px-4 font-bold">Nama Kimia</th>
                        <th className="py-2 px-4 font-bold">No. CAS</th>
                        <th className="py-2 px-4 font-bold">% Berat</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="py-2 px-4">
                          {productName.toLowerCase().includes('hydrated') ? 'Kalsium Hidroksida (Ca(OH)2)' : 'Kalsium Oksida (CaO)'}
                        </td>
                        <td className="py-2 px-4">
                          {productName.toLowerCase().includes('hydrated') ? '1305-62-0' : '1305-78-8'}
                        </td>
                        <td className="py-2 px-4">&gt; 90%</td>
                      </tr>
                      <tr className="border-b border-slate-200 dark:border-slate-800">
                        <td className="py-2 px-4">Kalsium Karbonat (CaCO3)</td>
                        <td className="py-2 px-4">471-34-1</td>
                        <td className="py-2 px-4">&lt; 5%</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-4">Magnesium Oksida (MgO)</td>
                        <td className="py-2 px-4">1309-48-4</td>
                        <td className="py-2 px-4">&lt; 2%</td>
                      </tr>
                    </tbody>
                  </table>
                </section>

                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">4. Tindakan Pertolongan Pertama</h3>
                  <div className="pl-4 space-y-3">
                    <p><strong>Kontak Mata:</strong> Segera bilas dengan air mengalir yang banyak selama minimal 15 menit, sesekali angkat kelopak mata atas dan bawah. Dapatkan bantuan medis segera.</p>
                    <p><strong>Kontak Kulit:</strong> Cuci area yang terkena dengan sabun dan air yang banyak. Lepaskan pakaian yang terkontaminasi. Dapatkan bantuan medis jika iritasi berkembang atau menetap.</p>
                    <p><strong>Terhirup:</strong> Pindahkan korban ke udara segar. Jika tidak bernapas, berikan pernapasan buatan. Dapatkan bantuan medis.</p>
                    <p><strong>Tertelan:</strong> JANGAN memaksakan muntah. Berikan 1-2 gelas air jika korban sadar. Jangan pernah memberikan apapun melalui mulut kepada orang yang tidak sadar. Dapatkan bantuan medis segera.</p>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">5. Tindakan Pemadaman Kebakaran</h3>
                  <div className="pl-4 space-y-2">
                    <p><strong>Sifat Mudah Terbakar:</strong> Tidak mudah terbakar.</p>
                    <p><strong>Media Pemadam:</strong> Gunakan media pemadam yang sesuai untuk kebakaran di sekitarnya. Produk ini sendiri tidak terbakar. {!productName.toLowerCase().includes('hydrated') && <span className="text-red-600 font-bold">JANGAN GUNAKAN AIR secara langsung pada material karena dapat menghasilkan panas tinggi.</span>}</p>
                    <p><strong>Bahaya Khusus:</strong> {productName.toLowerCase().includes('hydrated') ? 'Kalsium hidroksida tidak mudah terbakar atau meledak. Namun, bereaksi keras dengan asam kuat.' : 'Bereaksi hebat dengan air melepaskan panas yang cukup untuk menyalakan bahan yang mudah terbakar di sekitarnya.'}</p>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">6. Tindakan Pelepasan Tidak Sengaja</h3>
                  <div className="pl-4 space-y-2">
                    <p><strong>Pencegahan Pribadi:</strong> Gunakan alat pelindung diri yang sesuai (lihat Bagian 8). Hindari pembentukan debu. Pastikan ventilasi yang memadai.</p>
                    <p><strong>Pencegahan Lingkungan:</strong> Jangan biarkan produk masuk ke saluran pembuangan atau saluran air.</p>
                    <p><strong>Metode Pembersihan:</strong> Sapu atau vakum tumpahan dan tempatkan dalam wadah tertutup untuk pembuangan. Hindari menyapu kering yang dapat menimbulkan debu. {!productName.toLowerCase().includes('hydrated') && 'Jaga agar tetap kering.'}</p>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">7. Penanganan dan Penyimpanan</h3>
                  <div className="pl-4 space-y-2">
                    <p><strong>Penanganan:</strong> Hindari kontak dengan kulit dan mata. Hindari menghirup debu. Gunakan hanya dengan ventilasi yang memadai. Cuci tangan dengan bersih setelah penanganan.</p>
                    <p><strong>Penyimpanan:</strong> Simpan di tempat yang sejuk, kering, dan berventilasi baik. Jauhkan dari bahan yang tidak cocok (asam kuat{productName.toLowerCase().includes('hydrated') ? '' : ', air, kelembaban'}). Simpan dalam wadah tertutup rapat untuk mencegah penyerapan kelembaban dan karbon dioksida dari udara.</p>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">8. Kontrol Paparan / Perlindungan Pribadi</h3>
                  <div className="pl-4 space-y-3">
                    <p><strong>Batas Paparan:</strong> ACGIH TLV: {productName.toLowerCase().includes('hydrated') ? '5 mg/m3' : '2 mg/m3'} TWA. OSHA PEL: {productName.toLowerCase().includes('hydrated') ? '15 mg/m3 (total debu), 5 mg/m3 (fraksi terhirup)' : '5 mg/m3'}.</p>
                    <p><strong>Kontrol Teknik:</strong> Sediakan ventilasi pembuangan lokal atau umum untuk menjaga konsentrasi debu di bawah batas paparan yang diizinkan.</p>
                    <p><strong>Perlindungan Mata:</strong> Kacamata pengaman bahan kimia (chemical safety goggles) atau pelindung wajah penuh.</p>
                    <p><strong>Perlindungan Kulit:</strong> Kenakan sarung tangan tahan bahan kimia yang sesuai dan pakaian pelindung untuk mencegah kontak kulit.</p>
                    <p><strong>Perlindungan Pernapasan:</strong> Gunakan respirator debu yang disetujui NIOSH jika konsentrasi debu melebihi batas paparan.</p>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold uppercase bg-slate-100 dark:bg-slate-800 p-2 mb-4 border-l-4 border-blue-600">9. Sifat Fisik dan Kimia</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pl-4">
                    <div><strong>Bentuk:</strong> Serbuk padat / Bongkahan</div>
                    <div><strong>Warna:</strong> Putih hingga abu-abu muda</div>
                    <div><strong>Bau:</strong> Tidak berbau</div>
                    <div><strong>pH:</strong> 12.4 (larutan jenuh pada 25°C)</div>
                    <div><strong>Titik Leleh:</strong> {productName.toLowerCase().includes('hydrated') ? 'Kehilangan air pada 580°C' : '2572°C'}</div>
                    <div><strong>Kelarutan dalam Air:</strong> {productName.toLowerCase().includes('hydrated') ? '1.65 g/L pada 20°C' : 'Bereaksi membentuk Ca(OH)2'}</div>
                    <div><strong>Berat Jenis:</strong> {productName.toLowerCase().includes('hydrated') ? '2.24' : '3.34'}</div>
                  </div>
                </section>

              </div>
              
              <div className="mt-16 pt-8 border-t border-slate-200 dark:border-slate-800 text-xs text-slate-500 text-center">
                <p>Informasi yang terkandung dalam MSDS ini diyakini akurat dan mewakili informasi terbaik yang saat ini tersedia bagi kami. Namun, kami tidak memberikan jaminan kelayakan jual atau jaminan lainnya, tersurat maupun tersirat, sehubungan dengan informasi tersebut, dan kami tidak bertanggung jawab atas penggunaannya.</p>
                <p className="mt-2">Tanggal Revisi: {new Date().toLocaleDateString('id-ID')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
