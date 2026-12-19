import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CareerMeta } from '../data';
import { Materia, MateriaEstado, Semestre } from '../types';

interface jsPDFWithAutoTable extends jsPDF {
  lastAutoTable: {
    finalY: number;
  };
}

export interface ExportProgressPdfParams {
  nombreInput: string;
  carreraActual: string;
  careerMeta: CareerMeta;
  plan: Semestre[];
  estadoMaterias: Map<string, MateriaEstado>;
  totalCreditos: number;
  maxCreditos: number;
}

export function exportProgressPdf({
  nombreInput,
  carreraActual,
  careerMeta,
  plan,
  estadoMaterias,
  totalCreditos,
  maxCreditos,
}: ExportProgressPdfParams) {
  const nombre = nombreInput.trim() || 'Estudiante';
  const pdf = new jsPDF() as jsPDFWithAutoTable;
  const titleY = 24;

  // UTEC Cyan accent top bar in PDF
  pdf.setFillColor(0, 169, 224);
  pdf.rect(0, 0, 210, 5, 'F');

  pdf.setFontSize(14);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(17, 24, 39);
  pdf.text('REPORTE DE AVANCE ACADÉMICO (NO OFICIAL)', 14, titleY);

  pdf.setFontSize(8.5);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(75, 85, 99);
  pdf.text(
    `Carrera: ${careerMeta.prefix} ${careerMeta.name} (${careerMeta.plan}) · UTEC`,
    14,
    titleY + 8
  );
  pdf.text(`Estudiante: ${nombre} · Fecha de emisión: ${new Date().toLocaleDateString()}`, 14, titleY + 13);

  pdf.setDrawColor(226, 232, 240);
  pdf.setLineWidth(0.4);
  pdf.line(14, titleY + 17, 196, titleY + 17);

  const statsTableY = titleY + 24;
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(17, 24, 39);
  pdf.text('I. Resumen general', 14, statsTableY);

  const progresoPorcentaje = maxCreditos > 0 ? (totalCreditos / maxCreditos) * 100 : 0;

  autoTable(pdf, {
    startY: statsTableY + 4,
    head: [['Métrica', 'Valor / Créditos']],
    body: [
      ['Créditos aprobados', totalCreditos.toString()],
      ['Créditos totales de la carrera', maxCreditos.toString()],
      ['Porcentaje de avance', `${progresoPorcentaje.toFixed(1)}%`],
      ['Estado actual', totalCreditos >= maxCreditos ? 'Carrera completa' : 'En curso'],
    ],
    theme: 'grid',
    headStyles: {
      fillColor: [0, 169, 224],
      textColor: [255, 255, 255],
      fontSize: 8.5,
      fontStyle: 'bold',
    },
    styles: {
      fontSize: 8,
      cellPadding: 2.5,
      font: 'helvetica',
      textColor: [31, 41, 55],
      lineColor: [226, 232, 240],
      lineWidth: 0.1,
    },
    columnStyles: {
      1: { fontStyle: 'bold' },
    },
  });

  let currentY = pdf.lastAutoTable.finalY + 14;

  if (currentY > 240) {
    pdf.addPage();
    currentY = 25;
  }
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(17, 24, 39);
  pdf.text('II. Detalle por semestre', 14, currentY);
  currentY += 6;

  plan.forEach((semestre) => {
    if (currentY > 230) {
      pdf.addPage();
      currentY = 25;
    }

    pdf.setFontSize(8.5);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(0, 169, 224);
    pdf.text(`SEMESTRE ${semestre.sem}`, 14, currentY);

    const tableData = semestre.materias.map((m: Materia) => {
      const estado = estadoMaterias.get(m.id) || 0;
      const estadoTxt = estado === 2 ? 'APROBADA' : estado === 1 ? 'CURSADA' : 'PENDIENTE';
      return [m.id, m.n, m.c.toString(), estadoTxt];
    });

    autoTable(pdf, {
      startY: currentY + 3,
      head: [['CÓDIGO', 'MATERIA', 'CRÉDITOS', 'ESTADO']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: [241, 245, 249],
        textColor: [17, 24, 39],
        fontSize: 8,
        fontStyle: 'bold',
        lineWidth: 0.1,
        lineColor: [203, 213, 225],
      },
      styles: {
        fontSize: 8,
        cellPadding: 2,
        font: 'helvetica',
        textColor: [31, 41, 55],
        lineColor: [226, 232, 240],
        lineWidth: 0.1,
      },
      columnStyles: {
        2: { halign: 'center' },
        3: { fontStyle: 'bold', halign: 'center' },
      },
      didParseCell: (data) => {
        if (data.section === 'body' && data.column.index === 3) {
          const cellValue = data.cell.text[0];
          if (cellValue === 'APROBADA') {
            data.cell.styles.textColor = [21, 128, 61];
            data.cell.styles.fontStyle = 'bold';
          } else if (cellValue === 'CURSADA') {
            data.cell.styles.textColor = [161, 98, 7];
          } else {
            data.cell.styles.textColor = [148, 163, 184];
          }
        }
      },
      didDrawPage: (data) => {
        currentY = data.cursor?.y || currentY;
      },
    });

    currentY = pdf.lastAutoTable.finalY + 8;
  });

  if (currentY > 220) {
    pdf.addPage();
    currentY = 25;
  }

  pdf.setDrawColor(226, 232, 240);
  pdf.setLineWidth(0.5);
  pdf.line(14, currentY + 2, 196, currentY + 2);

  pdf.setFontSize(8);
  pdf.setTextColor(75, 85, 99);
  pdf.setFont('helvetica', 'bold');
  pdf.text('DESCARGO DE RESPONSABILIDAD:', 14, currentY + 8);

  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(107, 114, 128);
  pdf.text(
    'Esta simulación de escolaridad ha sido generada de forma autónoma utilizando la plataforma no oficial',
    14,
    currentY + 13
  );
  pdf.text(
    'Malla Curricular Interactiva UTEC. Su finalidad es organizativa y carece de validez oficial ante Secretaría.',
    14,
    currentY + 17
  );

  pdf.text('----------------------------------------------------------------', 14, currentY + 34);
  pdf.text('Firma del estudiante', 14, currentY + 38);

  const totalPages = pdf.internal.pages.length - 1;
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    const pageHeight = pdf.internal.pageSize.height;
    const pageWidth = pdf.internal.pageSize.width;

    if (i > 1) {
      pdf.setFillColor(0, 169, 224);
      pdf.rect(0, 0, pageWidth, 3, 'F');
      pdf.setFontSize(7);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(107, 114, 128);
      pdf.text('UTEC · Reporte de avance académico (simulación personal)', 14, 10);
      pdf.setDrawColor(226, 232, 240);
      pdf.setLineWidth(0.3);
      pdf.line(14, 12, pageWidth - 14, 12);
    }

    pdf.setDrawColor(226, 232, 240);
    pdf.setLineWidth(0.3);
    pdf.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);

    pdf.setFontSize(7);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(107, 114, 128);
    pdf.text('Malla Curricular Interactiva · Documento no oficial de planificación estudiantil', 14, pageHeight - 10);
    pdf.text(`Página ${i} de ${totalPages}`, pageWidth - 14, pageHeight - 10, { align: 'right' });
  }

  pdf.save(`Reporte_Avance_UTEC_${carreraActual}_${nombre.replace(/\s+/g, '_')}.pdf`);
}
