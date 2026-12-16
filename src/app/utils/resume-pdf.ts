import { PORTFOLIO_DATA } from '../data/portfolio.data';

interface PdfTextLine {
  text: string;
  size: number;
  bold?: boolean;
  color?: [number, number, number];
  spacingAfter?: number;
  indent?: number;
}

function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\u2022/g, '-')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) {
    lines.push(current);
  }
  return lines;
}

export function buildResumePdfBlob(): Blob {
  const { profile, skills, projects, experiences } = PORTFOLIO_DATA;
  const pageWidth = 612;
  const pageHeight = 792;
  const marginLeft = 48;
  const contentWidth = pageWidth - marginLeft * 2;

  const entries: Array<PdfTextLine | { rule: true; spacingAfter?: number }> = [
    {
      text: profile.name,
      size: 20,
      bold: true,
      color: [0.09, 0.11, 0.22],
      spacingAfter: 6
    },
    {
      text: profile.role,
      size: 11.5,
      bold: true,
      color: [0.43, 0.18, 0.85],
      spacingAfter: 6
    },
    {
      text: `Email: ${profile.email}   |   GitHub: github.com/sneha471`,
      size: 9.5,
      color: [0.32, 0.36, 0.45],
      spacingAfter: 10
    },
    { rule: true, spacingAfter: 14 },

    {
      text: 'PROFILE SUMMARY',
      size: 10.5,
      bold: true,
      color: [0.43, 0.18, 0.85],
      spacingAfter: 5
    },
    ...wrapText(profile.aboutBio, 92).map((line) => ({
      text: line,
      size: 9.5,
      color: [0.15, 0.18, 0.25] as [number, number, number],
      spacingAfter: 3
    })),
    { text: '', size: 6, spacingAfter: 8 },

    {
      text: 'TECHNICAL SKILLS',
      size: 10.5,
      bold: true,
      color: [0.43, 0.18, 0.85],
      spacingAfter: 5
    },
    ...wrapText(skills.map((s) => s.name).join('  •  '), 90).map((line) => ({
      text: line,
      size: 9.5,
      color: [0.15, 0.18, 0.25] as [number, number, number],
      spacingAfter: 3
    })),
    { text: '', size: 6, spacingAfter: 8 },

    {
      text: 'FEATURED PROJECTS',
      size: 10.5,
      bold: true,
      color: [0.43, 0.18, 0.85],
      spacingAfter: 6
    }
  ];

  for (const project of projects) {
    entries.push({
      text: `${project.title}  (${project.techStack.join(', ')})`,
      size: 10,
      bold: true,
      color: [0.09, 0.11, 0.22],
      spacingAfter: 2
    });
    entries.push({
      text: project.sourceUrl,
      size: 8.5,
      color: [0.43, 0.18, 0.85],
      spacingAfter: 2
    });
    for (const line of wrapText(project.summary, 90)) {
      entries.push({
        text: line,
        size: 9.2,
        color: [0.22, 0.25, 0.33],
        spacingAfter: 2
      });
    }
    entries.push({ text: '', size: 4, spacingAfter: 5 });
  }

  entries.push({
    text: 'EXPERIENCE & FOCUS AREAS',
    size: 10.5,
    bold: true,
    color: [0.43, 0.18, 0.85],
    spacingAfter: 6
  });

  for (const exp of experiences) {
    entries.push({
      text: `${exp.role}  |  ${exp.period}`,
      size: 10,
      bold: true,
      color: [0.09, 0.11, 0.22],
      spacingAfter: 2
    });
    entries.push({
      text: exp.organization,
      size: 8.8,
      color: [0.38, 0.42, 0.52],
      spacingAfter: 3
    });
    for (const bullet of exp.bullets) {
      const wrapped = wrapText(`- ${bullet}`, 88);
      wrapped.forEach((line, idx) => {
        entries.push({
          text: line,
          size: 9.2,
          color: [0.22, 0.25, 0.33],
          indent: idx > 0 ? 10 : 4,
          spacingAfter: 2
        });
      });
    }
    entries.push({ text: '', size: 4, spacingAfter: 5 });
  }

  entries.push({ rule: true, spacingAfter: 10 });
  for (const line of wrapText(`"${profile.instructorQuote}" - ${profile.instructorAttribution}`, 92)) {
    entries.push({
      text: line,
      size: 9,
      color: [0.35, 0.38, 0.48],
      spacingAfter: 2
    });
  }

  // Render entries into page streams (supporting automatic page breaks)
  const pages: string[] = [];
  let stream = '';
  let y = pageHeight - 48;

  const pushPage = () => {
    pages.push(stream);
    stream = '';
    y = pageHeight - 48;
  };

  for (const item of entries) {
    if ('rule' in item) {
      if (y < 56) pushPage();
      stream += `0.85 0.86 0.90 RG 0.8 w ${marginLeft} ${y} m ${marginLeft + contentWidth} ${y} l S\n`;
      y -= item.spacingAfter ?? 10;
      continue;
    }

    const lineHeight = item.size * 1.3 + (item.spacingAfter ?? 2);
    if (y - lineHeight < 44) {
      pushPage();
    }

    if (item.text) {
      const font = item.bold ? '/F2' : '/F1';
      const [r, g, b] = item.color ?? [0.1, 0.1, 0.1];
      const x = marginLeft + (item.indent ?? 0);
      stream += `BT ${font} ${item.size} Tf ${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg 1 0 0 1 ${x} ${y.toFixed(2)} Tm (${sanitizePdfText(item.text)}) Tj ET\n`;
    }
    y -= lineHeight;
  }

  if (stream) {
    pages.push(stream);
  }

  // Build PDF 1.4 objects
  const objects: string[] = [];
  const addObj = (body: string): number => {
    objects.push(body);
    return objects.length;
  };

  const fontRegularId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
  const fontBoldId = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

  const pageIds: number[] = [];
  const pagesPlaceholderId = addObj(''); // filled after page objects are created

  for (const pageStream of pages) {
    const contentId = addObj(`<< /Length ${pageStream.length} >>\nstream\n${pageStream}endstream`);
    const pageId = addObj(
      `<< /Type /Page /Parent ${pagesPlaceholderId} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[pagesPlaceholderId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;
  const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesPlaceholderId} 0 R >>`);

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}
