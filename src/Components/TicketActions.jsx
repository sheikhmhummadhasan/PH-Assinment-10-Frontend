
"use client";

import html2canvas from "html2canvas-pro";
import jsPDF from "jspdf";

const TicketActions = ({ ticketId }) => {
  const exportPDF = async () => {
    const ticket = document.getElementById(ticketId);

    if (!ticket) return;

    const canvas = await html2canvas(ticket, {
      scale: 2,
      backgroundColor: "#ffffff",
      useCORS: true,
      ignoreElements: (element) =>
        element.hasAttribute("data-ticket-actions"),
    });

    const image = canvas.toDataURL("image/png");
    const pdf = new jsPDF("p", "mm", "a4");

    const width = 190;
    const height = (canvas.height * width) / canvas.width;

    pdf.addImage(image, "PNG", 10, 10, width, height);
    pdf.save("booking-ticket.pdf");
  };

  const printTicket = () => {
    const ticket = document.getElementById(ticketId);

    if (!ticket) return;

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Please allow pop-ups to print your ticket.");
      return;
    }

    const clonedTicket = ticket.cloneNode(true);

    clonedTicket
      .querySelectorAll("[data-ticket-actions]")
      .forEach((element) => element.remove());

    const styles = Array.from(
      document.querySelectorAll('link[rel="stylesheet"], style')
    )
      .map((element) => element.outerHTML)
      .join("");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html class="${document.documentElement.className}">
        <head>
          <title>Booking Ticket</title>
          ${styles}
          <style>
            body {
              padding: 20px;
              background: white;
            }
            @media print {
              body {
                padding: 0;
              }
            }
          </style>
        </head>
        <body>
          ${clonedTicket.outerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();

    printWindow.onload = () => {
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    };
  };

  return (
   <div
  data-ticket-actions
  className="flex justify-between gap-3 print:hidden"
>
  <button
    onClick={exportPDF}
    className="w-full rounded-lg bg-[#0F766E] px-4 py-2 text-sm font-semibold text-white transition duration-200 hover:bg-[#115E59] active:scale-[0.98]"
  >
    Export PDF
  </button>

  <button
    onClick={printTicket}
    className="w-full rounded-lg border border-[#0F766E] bg-white px-4 py-2 text-sm font-semibold text-[#0F766E] transition duration-200 hover:bg-[#F0FDFA] active:scale-[0.98]"
  >
    Print
  </button>
</div>
  );
};

export default TicketActions;
