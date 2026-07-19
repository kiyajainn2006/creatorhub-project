import api from "../api/axios";

export default function ResumePortfolio() {
  const download = async () => {
    const res = await api.get("/ai/portfolio-pdf", { responseType: "blob" });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "portfolio.pdf");
    document.body.appendChild(link);
    link.click();
  };

  return (
    <div className="page">
      <h2>Resume Portfolio</h2>
      <p>Generate a one-click, brand-ready PDF portfolio from your profile.</p>
      <button onClick={download}>Generate & Download PDF</button>
    </div>
  );
}
