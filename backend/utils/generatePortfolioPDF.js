const PDFDocument = require("pdfkit");

// Streams a one-page portfolio PDF for a creator directly to the HTTP response.
function generatePortfolioPDF(user, res) {
  const doc = new PDFDocument({ margin: 50 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", `attachment; filename=${user.name.replace(/\s+/g, "_")}_Portfolio.pdf`);
  doc.pipe(res);

  doc.fontSize(24).text(user.name, { align: "center" });
  doc.fontSize(14).fillColor("gray").text(`${user.niche || ""} Creator`, { align: "center" });
  doc.moveDown(1.5);

  doc.fillColor("black").fontSize(12);
  doc.text(`Instagram: @${user.instagramHandle || "-"}`);
  doc.text(`Location: ${user.city || "-"}`);
  doc.text(`Followers: ${(user.followers || 0).toLocaleString()}`);
  doc.text(`Average Views: ${(user.avgViews || 0).toLocaleString()}`);
  doc.text(`Engagement Rate: ${user.engagementRate || 0}%`);
  doc.moveDown(1);

  if (user.bio) {
    doc.fontSize(13).text("About", { underline: true });
    doc.fontSize(11).text(user.bio);
    doc.moveDown(1);
  }

  doc.fontSize(10).fillColor("gray").text("Generated with CreatorHub", { align: "center" });
  doc.end();
}

module.exports = generatePortfolioPDF;
