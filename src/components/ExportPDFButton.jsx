"use client";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default function ExportPDFButton({
  transactions,
}) {

  const exportPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(20);

    doc.text(
      "Laporan Keuangan FinWise",
      14,
      20
    );

    const tableData = transactions.map(
      (item) => [
        item.title,
        item.category,
        item.type,
        `Rp ${Number(item.amount).toLocaleString("id-ID")}`,
      ]
    );

    autoTable(doc, {
      startY: 30,

      head: [
        [
          "Nama",
          "Kategori",
          "Tipe",
          "Jumlah",
        ],
      ],

      body: tableData,
    });

    doc.save("laporan-finwise.pdf");
  };

  return (
    <button
      onClick={exportPDF}
      className="bg-green-600 hover:bg-green-700 px-5 py-3 rounded-2xl"
    >
      Export PDF
    </button>
  );
}