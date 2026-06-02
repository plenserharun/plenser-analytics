"use client";

import jsPDF
from "jspdf";

import html2canvas
from "html2canvas";

export default function
ExportReport() {

  async function
  exportDashboard() {

    const dashboard =
      document.getElementById(
        "dashboard-report"
      );

    if (!dashboard) {

      return;

    }

    const canvas =
      await html2canvas(
        dashboard,
        {

          backgroundColor:
            "#ffffff",

          scale: 3,

          useCORS: true,

          logging: false,

        }
      );

    const image =
      canvas.toDataURL(
        "image/png"
      );

    const pdf =
      new jsPDF(
        "p",
        "mm",
        "a4"
      );

    const pageWidth =
      210;

    const pageHeight =
      297;

    const margin =
      10;

    const usableWidth =
      pageWidth -
      margin * 2;

    const imageHeight =
      (
        canvas.height *
        usableWidth
      ) / canvas.width;

    pdf.setFillColor(
      248,
      250,
      252
    );

    pdf.rect(
      0,
      0,
      pageWidth,
      pageHeight,
      "F"
    );

    pdf.setFillColor(
      37,
      99,
      235
    );

    pdf.rect(
      0,
      0,
      pageWidth,
      28,
      "F"
    );

    pdf.setFontSize(24);

    pdf.setTextColor(
      255,
      255,
      255
    );

    pdf.text(
      "PLENSER Executive Analytics",
      12,
      18
    );

    pdf.setFontSize(10);

    pdf.setTextColor(
      230,
      230,
      230
    );

    pdf.text(
      `Generated ${new Date().toLocaleString()}`,
      12,
      24
    );

    pdf.setDrawColor(
      220,
      220,
      220
    );

    pdf.roundedRect(
      7,
      35,
      196,
      245,
      4,
      4
    );

    pdf.addImage(

      image,

      "PNG",

      margin,

      40,

      usableWidth,

      imageHeight

    );

    pdf.setFontSize(10);

    pdf.setTextColor(
      120,
      120,
      120
    );

    pdf.text(
      "PLENSER Social Intelligence Platform",
      12,
      289
    );

    pdf.text(
      "Confidential Executive Report",
      140,
      289
    );

    pdf.save(
      "plenser-visual-report.pdf"
    );

  }

  return (

    <div className="bg-[#232329] rounded-2xl p-6 mt-8 border border-[#2f2f37]">

      <div className="flex items-center justify-between">

        <div>

          <h2 className="text-3xl font-bold text-white">
            Executive Reporting
          </h2>

          <p className="text-gray-400 mt-2">
            Generate presentation-ready visual reports
          </p>

        </div>

        <button

          onClick={
            exportDashboard
          }

          className="bg-blue-600 hover:bg-blue-700 transition-all px-6 py-3 rounded-xl font-bold text-white shadow-lg"

        >

          Export Premium PDF

        </button>

      </div>

    </div>

  );

}