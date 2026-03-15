import { jsPDF } from 'jspdf';
import { PORTFOLIO_DATA } from '../constants';

export const generateResume = () => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  const contentWidth = pageWidth - (margin * 2);
  let y = 20;
  const lineHeight = 6;

  // Utilities
  const checkPageBreak = (heightNeeded: number) => {
    if (y + heightNeeded > 280) {
      doc.addPage();
      y = 20;
    }
  };

  const addSectionTitle = (title: string) => {
    checkPageBreak(15);
    y += 5;
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text(title.toUpperCase(), margin, y);
    doc.setLineWidth(0.5);
    doc.line(margin, y + 2, pageWidth - margin, y + 2);
    y += 8;
  };

  const addWrappedText = (text: string, x: number, maxWidth: number, fontSize: number = 10, font: string = "normal", color: string = "#000000") => {
    doc.setFontSize(fontSize);
    doc.setFont("helvetica", font);
    doc.setTextColor(color);
    const lines = doc.splitTextToSize(text, maxWidth);
    checkPageBreak(lines.length * lineHeight);
    doc.text(lines, x, y);
    y += (lines.length * lineHeight * 0.7);
  };

  // --- HEADER ---
  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text(PORTFOLIO_DATA.basics.name.toUpperCase(), pageWidth / 2, y, { align: 'center' });
  y += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const contactLine = `${PORTFOLIO_DATA.basics.phone} | ${PORTFOLIO_DATA.basics.email}`;
  doc.text(contactLine, pageWidth / 2, y, { align: 'center' });
  y += 5;
  
  const linkedIn = PORTFOLIO_DATA.basics.profiles.find(p => p.network === "LinkedIn")?.url || "";
  if (linkedIn) {
      doc.text(linkedIn, pageWidth / 2, y, { align: 'center' });
      y += 10;
  } else {
      y += 5;
  }

  // --- SUMMARY ---
  if (PORTFOLIO_DATA.basics.summary) {
    addSectionTitle("Professional Summary");
    addWrappedText(PORTFOLIO_DATA.basics.summary, margin, contentWidth);
    y += 5;
  }

  // --- EXPERIENCE ---
  if (PORTFOLIO_DATA.experience.length > 0) {
    addSectionTitle("Experience");
    PORTFOLIO_DATA.experience.forEach(exp => {
      checkPageBreak(25);
      
      // Role & Company
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text(exp.role, margin, y);
      
      const dateText = `${exp.startDate} - ${exp.endDate}`;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(dateText, pageWidth - margin, y, { align: 'right' });
      y += 5;
      
      doc.setFont("helvetica", "italic");
      doc.text(`${exp.company}, ${exp.location}`, margin, y);
      y += 6;

      // Highlights
      if (exp.highlights) {
        exp.highlights.forEach(hl => {
          checkPageBreak(10);
          doc.text("•", margin + 2, y);
          addWrappedText(hl, margin + 7, contentWidth - 10);
          y += 2; 
        });
      }
      y += 3;
    });
  }

  // --- PROJECTS ---
  if (PORTFOLIO_DATA.projects.length > 0) {
    addSectionTitle("Projects");
    PORTFOLIO_DATA.projects.forEach(proj => {
      checkPageBreak(25);
      
      doc.setFontSize(11);
      doc.setFont("helvetica", "bold");
      doc.text(proj.name, margin, y);
      
      // Tech stack if available
      if (proj.technologies && proj.technologies.length > 0) {
          const tech = proj.technologies.join(", ");
          doc.setFont("helvetica", "italic");
          doc.setFontSize(9);
          // Just below title
          doc.text(`(${tech})`, margin + doc.getTextWidth(proj.name) + 2, y);
      }
      y += 5;

      if (proj.description) {
         addWrappedText(proj.description, margin, contentWidth);
         y += 2;
      }

      if (proj.highlights) {
        proj.highlights.forEach(hl => {
          checkPageBreak(10);
          doc.text("•", margin + 2, y);
          addWrappedText(hl, margin + 7, contentWidth - 10);
          y += 2;
        });
      }
      y += 4;
    });
  }

  // --- EDUCATION ---
  if (PORTFOLIO_DATA.education.length > 0) {
      addSectionTitle("Education");
      PORTFOLIO_DATA.education.forEach(edu => {
          checkPageBreak(15);
          doc.setFontSize(11);
          doc.setFont("helvetica", "bold");
          doc.text(edu.institution, margin, y);
          
          if (edu.startDate || edu.endDate) {
              const dates = `${edu.startDate ? edu.startDate + ' - ' : ''}${edu.endDate || ''}`;
              doc.setFontSize(10);
              doc.setFont("helvetica", "normal");
              doc.text(dates, pageWidth - margin, y, { align: 'right' });
          }
          y += 5;
          
          if (edu.degree) {
              doc.setFont("helvetica", "normal");
              let degreeLine = edu.degree;
              if (edu.field) degreeLine += ` in ${edu.field}`;
              doc.text(degreeLine, margin, y);
              y += 6;
          }
          y += 2;
      });
  }

  // --- SKILLS ---
  if (PORTFOLIO_DATA.skills.length > 0) {
      addSectionTitle("Technical Skills");
      PORTFOLIO_DATA.skills.forEach(skillCat => {
          checkPageBreak(10);
          doc.setFontSize(10);
          doc.setFont("helvetica", "bold");
          doc.text(`${skillCat.category}:`, margin, y);
          
          doc.setFont("helvetica", "normal");
          const items = skillCat.items.join(", ");
          // Wrap if needed
          const catWidth = doc.getTextWidth(`${skillCat.category}: `);
          addWrappedText(items, margin + catWidth + 2, contentWidth - catWidth - 5);
          y += 2;
      });
  }

  // --- CERTIFICATIONS ---
  if (PORTFOLIO_DATA.certifications.length > 0) {
      addSectionTitle("Certifications & Training");
      PORTFOLIO_DATA.certifications.forEach(cert => {
          checkPageBreak(10);
          doc.setFontSize(10);
          doc.setFont("helvetica", "normal");
          const certText = `• ${cert.name} - ${cert.issuer}`;
          addWrappedText(certText, margin, contentWidth);
          y += 2;
      });
  }

  doc.save(`${PORTFOLIO_DATA.basics.name.replace(/\s+/g, '_')}_Resume.pdf`);
};