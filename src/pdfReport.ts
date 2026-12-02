import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import type { CareerMeta } from './data';
import type { Materia, MateriaEstado, Semestre } from './types';

interface jsPDFWithAutoTable extends jsPDF {
  lastAutoTable: {
    finalY: number;
  };
}

const ISOTIPO_LINES: Array<[number, number, number, number]> = [
  // 6 radial spokes
  [50, 43.8, 50, 26.2],
  [55.37, 46.9, 70.61, 38.1],
  [55.37, 53.1, 70.61, 61.9],
  [50, 56.2, 50, 73.8],
  [44.63, 53.1, 29.39, 61.9],
  [44.63, 46.9, 29.39, 38.1],
  // 6 outer hexagon edges
  [55.54, 23.2, 70.44, 31.8],
  [75.98, 41.4, 75.98, 58.6],
  [70.44, 68.2, 55.54, 76.8],
  [44.46, 76.8, 29.56, 68.2],
  [24.02, 58.6, 24.02, 41.4],
  [29.56, 31.8, 44.46, 23.2],
];

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return [r, g, b];
    }
  }
  return [0, 169, 224];
}

function getRelativeLuminance([r, g, b]: [number, number, number]): number {
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function getReadableTextAccent(rgb: [number, number, number]): [number, number, number] {
  // Ensure light accents (e.g. yellow #F6CA21) remain readable on white PDF paper
  if (getRelativeLuminance(rgb) > 0.62) {
    return [Math.round(rgb[0] * 0.62), Math.round(rgb[1] * 0.56), Math.round(rgb[2] * 0.25)];
  }
  return rgb;
}

function drawDepartmentShieldPDF(
  pdf: jsPDF,
  cx: number,
  cy: number,
  radius: number,
  deptRgb: [number, number, number]
) {
  pdf.setFillColor(deptRgb[0], deptRgb[1], deptRgb[2]);
  pdf.circle(cx, cy, radius, 'F');

  pdf.setDrawColor(255, 255, 255);
  pdf.setLineWidth(radius * 0.11);
  pdf.setLineCap('round');

  const mapCoord = (val: number, center: number) => center + ((val - 50) / 48) * radius;
  ISOTIPO_LINES.forEach(([x1, y1, x2, y2]) => {
    pdf.line(mapCoord(x1, cx), mapCoord(y1, cy), mapCoord(x2, cx), mapCoord(y2, cy));
  });
}

export interface GeneratePDFParams {
  nombreInput: string;
  carreraActual: string;
  careerMeta: CareerMeta;
  plan: Semestre[];
  todasLasMaterias: Materia[];
  materiasDisponibles: Materia[];
  estadoMaterias: Map<string, MateriaEstado>;
  totalCreditos: number;
  isMateriaCompletada: (m: Materia) => boolean;
}

export function generateProgressPDF({
  nombreInput,
  carreraActual,
  careerMeta,
  plan,
  todasLasMaterias,
  materiasDisponibles,
  estadoMaterias,
  totalCreditos,
  isMateriaCompletada,
}: GeneratePDFParams) {
  const nombre = nombreInput.trim() || 'Estudiante';
  const pdf = new jsPDF() as jsPDFWithAutoTable;

  const deptRgb = hexToRgb(careerMeta.departmentColor || '#00A9E0');
  const deptTextRgb = getReadableTextAccent(deptRgb);
  const deptHeaderTextRgb: [number, number, number] =
    getRelativeLuminance(deptRgb) > 0.68 ? [17, 24, 39] : [255, 255, 255];

  const now = new Date();
  const fechaStr = now.toLocaleDateString('es-UY', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const horaStr = now.toLocaleTimeString('es-UY', {
    hour: '2-digit',
    minute: '2-digit',
  });

  // Top department color bar
  pdf.setFillColor(deptRgb[0], deptRgb[1], deptRgb[2]);
  pdf.rect(0, 0, 210, 5.5, 'F');

  // Official circular department shield / isotipo on header left
  drawDepartmentShieldPDF(pdf, 21.5, 21.5, 7.5, deptRgb);

  const headerTextX = 33;
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(deptTextRgb[0], deptTextRgb[1], deptTextRgb[2]);
  pdf.text(careerMeta.department.toUpperCase(), headerTextX, 15.5);

  pdf.setFontSize(13.5);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(17, 24, 39);
  pdf.text('REPORTE DE AVANCE ACADÉMICO (NO OFICIAL)', headerTextX, 21.5);

  pdf.setFontSize(8.5);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(55, 65, 81);
  pdf.text(
    `Carrera: ${careerMeta.prefix} ${careerMeta.name} (${careerMeta.plan}) · UTEC`,
    headerTextX,
    27
  );
  pdf.setTextColor(107, 114, 128);
  pdf.text(
    `Estudiante: ${nombre} · Generado el ${fechaStr} a las ${horaStr} hs`,
    headerTextX,
    31.8
  );

  pdf.setDrawColor(226, 232, 240);
  pdf.setLineWidth(0.45);
  pdf.line(14, 36.5, 196, 36.5);

  // Calculations for Summary & Breakdown
  const totalCreditosMalla = todasLasMaterias.reduce((acc, m) => acc + m.c, 0);
  const progresoPorcentaje = totalCreditosMalla > 0 ? (totalCreditos / totalCreditosMalla) * 100 : 0;
  const materiasAprobadasCount = todasLasMaterias.filter((m) => estadoMaterias.get(m.id) === 2).length;
  const materiasCursadasCount = todasLasMaterias.filter((m) => estadoMaterias.get(m.id) === 1).length;
  const creditosCursados = todasLasMaterias.reduce(
    (acc, m) => acc + (estadoMaterias.get(m.id) === 1 ? m.c : 0),
    0
  );
  const pendientesBloqueadasCount = Math.max(
    0,
    todasLasMaterias.length - materiasAprobadasCount - materiasCursadasCount - materiasDisponibles.length
  );

  // Section I: General Summary
  let currentY = 43.5;
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(17, 24, 39);
  pdf.text('I. Resumen general', 14, currentY);

  autoTable(pdf, {
    startY: currentY + 3.5,
    head: [['Métrica académica', 'Valor / Créditos']],
    body: [
      ['Departamento', careerMeta.department],
      ['Créditos aprobados', `${totalCreditos} de ${totalCreditosMalla} cr. (${progresoPorcentaje.toFixed(1)}%)`],
      ['Créditos cursados (sin examen)', `${creditosCursados} cr.`],
      ['Asignaturas aprobadas', `${materiasAprobadasCount} de ${todasLasMaterias.length}`],
      ['Materias disponibles para cursar', `${materiasDisponibles.length} desbloqueadas`],
      ['Materias pendientes con previas', `${pendientesBloqueadasCount} bloqueadas`],
      ['Estado general', totalCreditos >= totalCreditosMalla && totalCreditosMalla > 0 ? 'Carrera completa' : 'En curso'],
    ],
    theme: 'grid',
    headStyles: {
      fillColor: deptRgb,
      textColor: deptHeaderTextRgb,
      fontSize: 8.5,
      fontStyle: 'bold',
    },
    styles: {
      fontSize: 8,
      cellPadding: 2.4,
      font: 'helvetica',
      textColor: [31, 41, 55],
      lineColor: [226, 232, 240],
      lineWidth: 0.1,
    },
    columnStyles: {
      0: { cellWidth: 72 },
      1: { fontStyle: 'bold' },
    },
  });

  currentY = pdf.lastAutoTable.finalY + 11;

  // Section II: Semester Credit Breakdown
  if (currentY > 225) {
    pdf.addPage();
    currentY = 22;
  }

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(17, 24, 39);
  pdf.text('II. Desglose de créditos por semestre', 14, currentY);

  const semSummaryRows = plan.map((semestre) => {
    const totalMat = semestre.materias.length;
    const aprobadas = semestre.materias.filter((m) => estadoMaterias.get(m.id) === 2).length;
    const crAprobados = semestre.materias.reduce(
      (acc, m) => acc + (isMateriaCompletada(m) ? m.c : 0),
      0
    );
    const crCursados = semestre.materias.reduce(
      (acc, m) => acc + (estadoMaterias.get(m.id) === 1 ? m.c : 0),
      0
    );
    const crTotales = semestre.materias.reduce((acc, m) => acc + m.c, 0);
    const pct = crTotales > 0 ? ((crAprobados / crTotales) * 100).toFixed(0) : '0';

    return [
      `Semestre ${semestre.sem}`,
      `${aprobadas} / ${totalMat}`,
      `${crAprobados}`,
      `${crCursados}`,
      `${crTotales}`,
      `${pct}%`,
    ];
  });

  semSummaryRows.push([
    'TOTAL CARRERA',
    `${materiasAprobadasCount} / ${todasLasMaterias.length}`,
    `${totalCreditos}`,
    `${creditosCursados}`,
    `${totalCreditosMalla}`,
    `${progresoPorcentaje.toFixed(1)}%`,
  ]);

  autoTable(pdf, {
    startY: currentY + 3.5,
    head: [['Semestre', 'Aprobadas', 'Cr. aprobados', 'Cr. cursados', 'Cr. totales', 'Avance']],
    body: semSummaryRows,
    theme: 'striped',
    headStyles: {
      fillColor: deptRgb,
      textColor: deptHeaderTextRgb,
      fontSize: 8,
      fontStyle: 'bold',
    },
    styles: {
      fontSize: 7.8,
      cellPadding: 2.1,
      font: 'helvetica',
      textColor: [31, 41, 55],
      lineColor: [226, 232, 240],
      lineWidth: 0.1,
    },
    columnStyles: {
      1: { halign: 'center' },
      2: { halign: 'center', fontStyle: 'bold' },
      3: { halign: 'center' },
      4: { halign: 'center' },
      5: { halign: 'center', fontStyle: 'bold' },
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.row.index === semSummaryRows.length - 1) {
        data.cell.styles.fillColor = [241, 245, 249];
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.textColor = [17, 24, 39];
      }
    },
  });

  currentY = pdf.lastAutoTable.finalY + 11;

  // Section III: Available & Pending Courses
  if (currentY > 225) {
    pdf.addPage();
    currentY = 22;
  }

  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(17, 24, 39);
  pdf.text('III. Materias disponibles para cursar y pendientes', 14, currentY);

  const semByMateriaId = new Map<string, number>();
  plan.forEach((s) => s.materias.forEach((m) => semByMateriaId.set(m.id, s.sem)));

  if (materiasDisponibles.length > 0) {
    const disponiblesRows = materiasDisponibles.map((m) => [
      m.id,
      m.n,
      `Sem. ${semByMateriaId.get(m.id) ?? '-'}`,
      m.a || 'General',
      `${m.c} cr.`,
    ]);

    autoTable(pdf, {
      startY: currentY + 3.5,
      head: [['CÓDIGO', 'MATERIA DISPONIBLE', 'SEM.', 'ÁREA', 'CRÉDITOS']],
      body: disponiblesRows,
      theme: 'striped',
      headStyles: {
        fillColor: [241, 245, 249],
        textColor: [17, 24, 39],
        fontSize: 7.8,
        fontStyle: 'bold',
        lineWidth: 0.1,
        lineColor: [203, 213, 225],
      },
      styles: {
        fontSize: 7.8,
        cellPadding: 2,
        font: 'helvetica',
        textColor: [31, 41, 55],
        lineColor: [226, 232, 240],
        lineWidth: 0.1,
      },
      columnStyles: {
        0: { cellWidth: 20, fontStyle: 'bold' },
        2: { cellWidth: 16, halign: 'center' },
        3: { cellWidth: 38 },
        4: { cellWidth: 20, halign: 'center' },
      },
    });
    currentY = pdf.lastAutoTable.finalY + 5;
  } else {
    pdf.setFontSize(8.5);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(107, 114, 128);
    pdf.text(
      totalCreditos >= totalCreditosMalla && totalCreditosMalla > 0
        ? 'Completaste todas las materias del plan de estudios.'
        : 'No hay nuevas materias desbloqueadas disponibles en este momento.',
      14,
      currentY + 6
    );
    currentY += 11;
  }

  if (pendientesBloqueadasCount > 0) {
    pdf.setFontSize(8);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(107, 114, 128);
    pdf.text(
      `Nota: quedan además ${pendientesBloqueadasCount} asignaturas pendientes con previas por aprobar (detalladas por semestre abajo).`,
      14,
      currentY
    );
    currentY += 9;
  } else {
    currentY += 4;
  }

  // Section IV: Detailed Breakdown by Semester
  if (currentY > 230) {
    pdf.addPage();
    currentY = 22;
  }
  pdf.setFontSize(10);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(17, 24, 39);
  pdf.text('IV. Detalle completo por semestre', 14, currentY);
  currentY += 6.5;

  plan.forEach((semestre) => {
    if (currentY > 230) {
      pdf.addPage();
      currentY = 22;
    }

    const semAprobCr = semestre.materias.reduce(
      (acc, m) => acc + (isMateriaCompletada(m) ? m.c : 0),
      0
    );
    const semTotalCr = semestre.materias.reduce((acc, m) => acc + m.c, 0);

    pdf.setFontSize(8.5);
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(deptTextRgb[0], deptTextRgb[1], deptTextRgb[2]);
    pdf.text(`SEMESTRE ${semestre.sem} · ${semAprobCr}/${semTotalCr} créditos aprobados`, 14, currentY);

    const tableData = semestre.materias.map((m) => {
      const estado = estadoMaterias.get(m.id) || 0;
      const estadoTxt = estado === 2 ? 'APROBADA' : estado === 1 ? 'CURSADA' : 'PENDIENTE';
      return [m.id, m.n, m.c.toString(), estadoTxt];
    });

    autoTable(pdf, {
      startY: currentY + 2.5,
      head: [['CÓDIGO', 'MATERIA', 'CRÉDITOS', 'ESTADO']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: [241, 245, 249],
        textColor: [17, 24, 39],
        fontSize: 7.8,
        fontStyle: 'bold',
        lineWidth: 0.1,
        lineColor: [203, 213, 225],
      },
      styles: {
        fontSize: 7.8,
        cellPadding: 2,
        font: 'helvetica',
        textColor: [31, 41, 55],
        lineColor: [226, 232, 240],
        lineWidth: 0.1,
      },
      columnStyles: {
        0: { cellWidth: 22 },
        2: { cellWidth: 22, halign: 'center' },
        3: { cellWidth: 28, fontStyle: 'bold', halign: 'center' },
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

    currentY = pdf.lastAutoTable.finalY + 7.5;
  });

  if (currentY > 220) {
    pdf.addPage();
    currentY = 22;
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

  pdf.text('----------------------------------------------------------------', 14, currentY + 32);
  pdf.text('Firma del estudiante', 14, currentY + 36);

  const totalPages = pdf.internal.pages.length - 1;
  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);
    const pageHeight = pdf.internal.pageSize.height;
    const pageWidth = pdf.internal.pageSize.width;

    if (i > 1) {
      pdf.setFillColor(deptRgb[0], deptRgb[1], deptRgb[2]);
      pdf.rect(0, 0, pageWidth, 3, 'F');
      pdf.setFontSize(7);
      pdf.setFont('helvetica', 'normal');
      pdf.setTextColor(107, 114, 128);
      pdf.text(
        `UTEC · ${careerMeta.prefix} ${careerMeta.name} (${careerMeta.plan}) · ${fechaStr}`,
        14,
        10
      );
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
    pdf.text(
      `Malla Curricular Interactiva · Generado el ${fechaStr} ${horaStr} hs`,
      14,
      pageHeight - 10
    );
    pdf.text(`Página ${i} de ${totalPages}`, pageWidth - 14, pageHeight - 10, { align: 'right' });
  }

  pdf.save(`Reporte_Avance_UTEC_${carreraActual}_${nombre.replace(/\s+/g, '_')}.pdf`);
}
