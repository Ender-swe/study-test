// A single Letter page for the 24 modules. All PDF offsets below are ASCII byte offsets.
function createReportPdf(results, passingPercent) {
  const lines = [];
  function text(x, y, size, value, bold = false) {
    const literal = String(value).replace(/[^ -~]/g, "-").replace(/[()\\]/g, "\\$&");
    lines.push(`BT /${bold ? "Bold" : "Regular"} ${size} Tf ${x} ${y} Td (${literal}) Tj ET`);
  }
  const passed = results.filter((row) => row.status === "Passed").length;
  text(36, 750, 21, "EWN-CBT practice report", true);
  text(36, 727, 11, `Tests passed: ${passed} of ${results.length}`, true);
  text(36, 707, 10, `Practice cutoff: ${passingPercent}%. All questions must be answered for a final score.`);
  text(36, 690, 9, `Generated ${new Date().toISOString().slice(0, 10)} (UTC) from current answers.`);
  text(36, 657, 10, "Test", true);
  text(348, 657, 10, "Answered", true);
  text(421, 657, 10, "Score", true);
  text(500, 657, 10, "Result", true);
  let y = 635;
  for (const row of results) {
    lines.push(`0.8 G 36 ${y + 13} m 576 ${y + 13} l S`);
    let line = "";
    let titleY = y;
    for (const word of row.title.split(" ")) {
      if (line.length + word.length > 55) {
        text(36, titleY, 9, line);
        titleY -= 11;
        line = "";
      }
      line += (line ? " " : "") + word;
    }
    text(36, titleY, 9, line);
    text(348, y, 9, `${row.answered}/${row.total}`);
    const complete = row.answered === row.total;
    text(421, y, 9, complete ? `${row.correct}/${row.total} (${Math.round(100 * row.correct / row.total)}%)` : "-");
    text(500, y, 9, row.status, complete);
    y = titleY - 22;
  }
  const stream = lines.join("\n") + "\n";
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /Regular 4 0 R /Bold 5 0 R >> >> /Contents 6 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}endstream`,
  ];
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, i) => {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${object}\nendobj\n`;
  });
  const start = pdf.length;
  pdf += `xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1))
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;
  return new Blob([pdf], { type: "application/pdf" });
}
