"use client";

import { jsPDF } from "jspdf";
import {
  getEducationData,
  getExperienceData,
  getPortfolioProjects,
  getPortfolioSkills,
  getProfileData,
  getSocialLinks,
} from "../data/portfolio";

async function loadImageAsDataUrl(url: string): Promise<string | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === "string" ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

/**
 * Generates and downloads a multi-page, ATS-friendly A4 (210 x 297 mm) vector PDF
 * populated strictly from verified portfolio JSON data.
 */
export async function downloadA4CvPdf(): Promise<void> {
  const profile = getProfileData();
  const socialLinks = getSocialLinks();
  const experiences = getExperienceData();
  const educations = getEducationData();
  const skillCategories = getPortfolioSkills();
  const projects = getPortfolioProjects();

  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 16;
  const marginTop = 16;
  const marginBottom = 16;
  const contentWidth = pageWidth - marginX * 2;
  let y = marginTop;

  const ensureSpace = (neededMm: number) => {
    if (y + neededMm > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(12);
    y += 3;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(title.toUpperCase(), marginX, y);
    y += 2;
    doc.setDrawColor(14, 165, 233);
    doc.setLineWidth(0.5);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 5;
  };

  const addWrappedText = (
    text: string,
    fontSize = 9.5,
    color: [number, number, number] = [51, 65, 85],
    indent = 0
  ) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(text, contentWidth - indent) as string[];
    const lineHeight = fontSize * 0.43;
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
  };

  // Header with Profile Photo
  const photoDataUrl = await loadImageAsDataUrl("/images/profile.jpg");
  const headerTextWidth = photoDataUrl ? contentWidth - 28 : contentWidth;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42);
  doc.text(profile.name, marginX, y + 5);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(2, 132, 199);
  doc.text(profile.badge, marginX, y + 11);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(71, 85, 105);
  const contactLine = `${profile.email}  |  ${profile.phone}  |  ${profile.location}`;
  const contactLines = doc.splitTextToSize(
    contactLine,
    headerTextWidth
  ) as string[];
  doc.text(contactLines, marginX, y + 16.5);

  const github = socialLinks.find((s) => s.icon === "github")?.url;
  const linkedin = socialLinks.find((s) => s.icon === "linkedin")?.url;
  const linksLine = [github, linkedin].filter(Boolean).join("  |  ");
  if (linksLine) {
    const linkWrapped = doc.splitTextToSize(
      linksLine,
      headerTextWidth
    ) as string[];
    doc.text(linkWrapped, marginX, y + 21.5);
  }

  if (photoDataUrl) {
    doc.addImage(photoDataUrl, "JPEG", pageWidth - marginX - 23, y, 23, 23);
  }

  y += 28;

  // Professional Summary
  addSectionTitle("Professional Summary");
  addWrappedText(profile.introduction, 9.5);
  y += 2;

  // Experience
  addSectionTitle("Experience");
  for (const exp of experiences) {
    ensureSpace(16);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(`${exp.role} — ${exp.company}`, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(100, 116, 139);
    doc.text(exp.period, pageWidth - marginX, y, { align: "right" });
    y += 4.2;

    doc.text(exp.location, marginX, y);
    y += 4.2;

    for (const bullet of exp.bullets) {
      addWrappedText(`• ${bullet}`, 9, [51, 65, 85], 2);
    }
    y += 2.5;
  }

  // Technical Skills
  addSectionTitle("Technical Skills");
  for (const cat of skillCategories) {
    ensureSpace(9);
    const itemsText = cat.items
      .map((item) =>
        item.status === "Currently Learning"
          ? `${item.name} (Learning)`
          : item.name
      )
      .join(", ");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    doc.text(`${cat.title}:`, marginX, y);
    y += 4;
    addWrappedText(itemsText, 8.8, [51, 65, 85], 2);
    y += 1.5;
  }

  // Projects
  addSectionTitle("Selected Projects");
  for (const proj of projects) {
    ensureSpace(16);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(proj.title, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(2, 132, 199);
    doc.text(proj.category, pageWidth - marginX, y, { align: "right" });
    y += 4.2;

    addWrappedText(proj.shortDescription, 9, [51, 65, 85], 0);
    addWrappedText(
      `Tech: ${proj.technologies.join(", ")}`,
      8.5,
      [71, 85, 105],
      0
    );

    const links = [proj.liveUrl, proj.apiUrl, proj.githubUrl]
      .filter(Boolean)
      .join(" | ");
    if (links) {
      addWrappedText(`Links: ${links}`, 8.2, [2, 132, 199], 0);
    }
    y += 2.5;
  }

  // Education
  addSectionTitle("Education");
  for (const edu of educations) {
    ensureSpace(14);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(edu.degree, marginX, y);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.8);
    doc.setTextColor(100, 116, 139);
    doc.text(edu.period, pageWidth - marginX, y, { align: "right" });
    y += 4.2;

    doc.text(edu.institution, marginX, y);
    y += 4.2;
    addWrappedText(edu.description, 9, [51, 65, 85], 0);
    y += 2;
  }

  doc.save("Mahabub-Alam-CV.pdf");
}
