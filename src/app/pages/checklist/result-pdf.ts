import { jsPDF } from 'jspdf';
import { checklistFor } from '../../content/checklist';
import { HealthCheck, resultOf } from '../../core/health-check';
import { SITE } from '../../core/site';

/** A4, in millimetres. */
const PAGE = { left: 18, right: 192, top: 20, bottom: 278 };
const MM_PER_POINT = 0.3528;

interface TextStyle {
  readonly size: number;
  readonly bold?: true;
  readonly soft?: true;
  readonly indent?: number;
  /** Space above, in millimetres. */
  readonly above?: number;
}

/** Makes the PDF of a filled-in health check in the browser. Nothing is sent anywhere. */
export function healthCheckPdf(check: HealthCheck): jsPDF {
  const pdf = new jsPDF();
  const result = resultOf(check);
  let y = PAGE.top;

  /** Moves to a new page when there is no room for what comes next. */
  const makeRoom = (height: number) => {
    if (y + height > PAGE.bottom) {
      pdf.addPage();
      y = PAGE.top;
    }
  };

  const write = (text: string, { size, bold, soft, indent = 0, above = 0 }: TextStyle) => {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal');
    pdf.setFontSize(size);
    pdf.setTextColor(soft ? 90 : 20);
    // The built-in fonts of a PDF only know straight quotes.
    const plain = text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
    const lines: string[] = pdf.splitTextToSize(plain, PAGE.right - PAGE.left - indent);
    const lineHeight = size * MM_PER_POINT * 1.35;
    makeRoom(above + lines.length * lineHeight);
    y += above;
    for (const line of lines) {
      y += lineHeight;
      pdf.text(line, PAGE.left + indent, y);
    }
  };

  const heading = (text: string) => {
    makeRoom(30);
    write(text, { size: 15, bold: true, above: 9 });
  };

  write(`${SITE.name} · Idira (CyberArk) health check`, { size: 10, soft: true });
  write('Your health check', { size: 22, bold: true, above: 2 });
  write(
    `${result.platform}. ${result.answered} of ${result.total} checks answered: ${result.yes} yes, ${result.no} no, ${result.unsure} not sure.`,
    { size: 11, above: 2 },
  );
  write('This page lists weak points. Share it only with people who need it.', {
    size: 10,
    soft: true,
    above: 2,
  });

  if (result.groups.length) {
    heading('What to do first');
    result.groups.forEach(({ title, fix, findOut }, index) => {
      makeRoom(22);
      write(`${index + 1}. ${title}`, { size: 12, bold: true, above: 5 });
      for (const [label, checks] of [
        ['Not yet', fix],
        ['Not sure', findOut],
      ] as const) {
        for (const { title: name, text } of checks) {
          write(`${label}: ${name}`, { size: 10.5, indent: 6, above: 2.5 });
          write(text, { size: 9.5, soft: true, indent: 6, above: 0.5 });
        }
      }
    });
  }

  heading('All answers');
  for (const area of checklistFor(check.platform)) {
    makeRoom(20);
    write(area.title, { size: 12, bold: true, above: 5 });
    if (check.unused.includes(area.title)) {
      write('Not used', { size: 10, soft: true, above: 1 });
      continue;
    }
    for (const { title } of area.checks) {
      write(`${check.answers[title] ?? 'Not answered'}: ${title}`, { size: 9.5, above: 0.6 });
    }
  }

  write(`Want a second pair of eyes? ${SITE.email}`, { size: 11, bold: true, above: 10 });
  return pdf;
}

export function savePdf(check: HealthCheck): void {
  healthCheckPdf(check).save('idira-cyberark-health-check.pdf');
}
