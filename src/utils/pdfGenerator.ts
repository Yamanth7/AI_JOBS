import { jsPDF } from "jspdf";
import { RankedResult, PresetRole } from "../types";

export interface PDFGeneratorOptions {
  presetRole: PresetRole;
  mandatorySkills: string[];
  secondarySkills: string[];
  weights: {
    skills: number;
    experience: number;
    education: number;
    activity: number;
    engagement: number;
  };
  results: RankedResult[];
  generationDate: string;
}

export function generateSourcingPDF(options: PDFGeneratorOptions) {
  const { presetRole, mandatorySkills, secondarySkills, weights, results, generationDate } = options;

  // Initialize jsPDF (A4 portrait size, units in mm)
  const doc = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  });

  const pageHeight = 297;
  const pageWidth = 210;
  const marginX = 16;
  const contentWidth = pageWidth - (marginX * 2); // 178mm of content space
  let posY = 20;

  // Helper functions for layouts
  const setPrimaryColor = () => doc.setTextColor(43, 44, 52); // Charcoal dark
  const setAccentColor = () => doc.setTextColor(79, 70, 229); // Indigo
  const setMutedColor = () => doc.setTextColor(115, 115, 115); // Neutral Gray
  const setSuccessColor = () => doc.setTextColor(16, 185, 129); // Emerald Green
  
  const checkPageBreak = (heightNeeded: number, sectionTitle?: string) => {
    if (posY + heightNeeded > pageHeight - 18) {
      doc.addPage();
      posY = 20;
      
      // Top header on each new page
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8);
      setMutedColor();
      doc.text("TALENTMATCH AI — EXECUTIVE SOURCING REPORT", marginX, 12);
      if (sectionTitle) {
        doc.text(sectionTitle.toUpperCase(), pageWidth - marginX - 2, 12, { align: "right" });
      }
      
      // Underline
      doc.setDrawColor(229, 231, 235);
      doc.setLineWidth(0.25);
      doc.line(marginX, 14, pageWidth - marginX, 14);
      posY = 22; // Start position below header line
    }
  };

  const drawHeading = (text: string, size = 13, prefixColor = true) => {
    checkPageBreak(12, text);
    
    if (prefixColor) {
      // Small vertical accent line
      doc.setFillColor(79, 70, 229); // Indigo
      doc.rect(marginX, posY - 0.5, 2.5, size * 0.4, "F");
    }
    
    setPrimaryColor();
    doc.setFont("helvetica", "bold");
    doc.setFontSize(size);
    doc.text(text, marginX + (prefixColor ? 4.5 : 0), posY + (size * 0.25));
    
    posY += size * 0.75 + 3;
  };

  const drawDivider = () => {
    checkPageBreak(6);
    doc.setDrawColor(243, 244, 246);
    doc.setLineWidth(0.5);
    doc.line(marginX, posY, pageWidth - marginX, posY);
    posY += 6;
  };

  // ==========================================
  // PAGE 1: COVER HEADER & STRATEGIC RATIONALE
  // ==========================================
  
  // Header Branding Frame
  doc.setFillColor(15, 15, 18); // Dark Elegant Banner Background
  doc.rect(marginX, posY, contentWidth, 38, "F");
  
  // Logo
  doc.setFillColor(245, 158, 11); // Amber
  doc.rect(marginX + 8, posY + 12, 11, 11, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(255, 255, 255);
  doc.text("TM", marginX + 10, posY + 20);

  // Sourcing Title inside Banner
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("TalentMatch AI", marginX + 24, posY + 17);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(191, 191, 191);
  doc.text("Executive Sourcing Shortlist & Project Insights Portfolio", marginX + 24, posY + 23);
  doc.text(`Generated on: ${generationDate} • Active Candidate DB`, marginX + 24, posY + 28);
  
  posY += 46;

  // Role Metadata Specs Box
  checkPageBreak(35);
  doc.setFillColor(249, 250, 251); // Gray 50
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.4);
  doc.rect(marginX, posY, contentWidth, 24, "FD");
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  setAccentColor();
  doc.text("TARGET POSITION:", marginX + 6, posY + 7);
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  setPrimaryColor();
  doc.text(presetRole.roleTitle, marginX + 44, posY + 7);
  
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  setAccentColor();
  doc.text("DEPARTMENT:", marginX + 6, posY + 13);
  
  doc.setFont("helvetica", "normal");
  setPrimaryColor();
  doc.text(presetRole.department, marginX + 44, posY + 13);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  setAccentColor();
  doc.text("TOTAL DIRECTORY:", marginX + 6, posY + 19);
  
  doc.setFont("helvetica", "normal");
  setPrimaryColor();
  doc.text(`${results.length} Candidates Screened (Hybrid Math + LLM Reasoning Mode)`, marginX + 44, posY + 19);

  posY += 30;

  // Title: Strategic Project Overview & Methodology
  drawHeading("Section 1: Rationale & Methodology Overview", 12);
  
  // Description Paragraphs
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  setPrimaryColor();
  
  const p1 = "Modern recruiters struggle with the 'Keyword Trap'—discarding high-potential developers, marketing managers, or machine learning specialists whose profiles contain non-traditional labels. TalentMatch AI addresses this core challenge. It applies structural weighting overlays directly onto Redrob portal behavioral profiles to highlight candidates with active professional signals, rapid recruiter reply cycles, high platform completeness, and short notice limitations.";
  
  const p1Lines = doc.splitTextToSize(p1, contentWidth);
  doc.text(p1Lines, marginX, posY);
  posY += p1Lines.length * 4.4 + 4;

  const p2 = "Our methodology uses an elegant two-tiered evaluation system designed to strike an optimal balance between algorithmic throughput and deep semantic understanding:";
  const p2Lines = doc.splitTextToSize(p2, contentWidth);
  checkPageBreak(p2Lines.length * 4.4 + 4);
  doc.text(p2Lines, marginX, posY);
  posY += p2Lines.length * 4.4 + 5;

  // Core Pillars Bullets
  const pillars = [
    {
      title: "Tier-1: Mathematical Scoring Engine (75% weight)",
      desc: "Instantly standardizes and parses multi-data nodes across candidate records: exact match proficiency for mandatory technical skills, secondary multipliers, verified connections, years of cumulative experience, academic tiers, and availability notice durations."
    },
    {
      title: "Tier-2: Generative Semantic Intelligence (25% weight)",
      desc: "Top 15 shortlisted profiles trigger server-side Gemini 3.5-flash evaluation. Generative reasoning analyzes project backgrounds, raw bullet points, and titles to estimate genuine role relevance, bypassing semantic mismatches and returning human-grade summary reasoning."
    },
    {
      title: "Redrob Portals Signal Science Coverage",
      desc: "Integrates deep candidate engagement telemetry such as recruiter response latency, interview completion rates, LinkedIn connection densities, and expected wage bounds matching direct corporate budgets."
    }
  ];

  pillars.forEach((pillar) => {
    const wrappedTitle = `${pillar.title}: `;
    const wrappedDesc = pillar.desc;
    
    const blockText = wrappedTitle + wrappedDesc;
    const blockLines = doc.splitTextToSize(blockText, contentWidth - 8);
    const height = blockLines.length * 4.2 + 6;
    
    checkPageBreak(height);
    
    // Draw small amber bullet
    doc.setFillColor(245, 158, 11);
    doc.circle(marginX + 2, posY + 1.8, 1, "F");
    
    // Split lines again to format the title bold part uniquely or just write standard text
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    setPrimaryColor();
    doc.text(blockLines, marginX + 6, posY + 3);
    
    posY += blockLines.length * 4.2 + 4;
  });

  // End Page 1 Footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  setMutedColor();
  doc.text("Executive Sourcing Overview • Page 1 of 3", pageWidth / 2, pageHeight - 10, { align: "center" });

  // ==========================================
  // PAGE 2: SOURCE SETUPS, WEIGHTS & ANALYTICS
  // ==========================================
  doc.addPage();
  posY = 20;

  drawHeading("Section 2: Active Sourcing Settings & Portal Analytics", 12);

  // Skills Setup Grid Info Box
  checkPageBreak(40);
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.rect(marginX, posY, contentWidth, 32, "FD");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  setAccentColor();
  doc.text("COGNITIVE FILTER PARAMETERS", marginX + 5, posY + 6);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  setPrimaryColor();
  doc.text("Core Mandatory Skills:", marginX + 5, posY + 14);
  doc.setFont("helvetica", "normal");
  const mandStr = mandatorySkills.length > 0 ? mandatorySkills.join(", ") : "None defined";
  const mandLines = doc.splitTextToSize(mandStr, contentWidth - 48);
  doc.text(mandLines, marginX + 44, posY + 14);
  
  // Calculate dynamic spacing since skills list can wrap
  const skillsDeltaY = Math.max(8, mandLines.length * 4);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  setPrimaryColor();
  doc.text("Preferred Secondary:", marginX + 5, posY + 14 + skillsDeltaY);
  doc.setFont("helvetica", "normal");
  const secStr = secondarySkills.length > 0 ? secondarySkills.join(", ") : "None defined";
  const secLines = doc.splitTextToSize(secStr, contentWidth - 48);
  doc.text(secLines, marginX + 44, posY + 14 + skillsDeltaY);

  posY += 32 + Math.max(0, (mandLines.length + secLines.length) * 3 - 10) + 4;

  // Weights Breakout
  checkPageBreak(50);
  drawHeading("Sourcing Score Weights Breakdown", 10, false);
  
  // Format standard table for weights
  const weightsArr = [
    { name: "Professional Skills Overlay (Core & Secondary)", val: weights.skills || 35, desc: "Evaluates exact skill matched nodes & proficiency ratings" },
    { name: "Experience Tenure & Target Title Alignment", val: weights.experience || 25, desc: "Cumulative active industry months & title relevance checks" },
    { name: "Academic Quality Indexes (Tier-1 to Tier-4)", val: weights.education || 10, desc: "Scores credentials, campus selectivity, & post-grad degrees" },
    { name: "Portal Buzz & Active Sourcing Completeness", val: weights.activity || 15, desc: "Checks profile completeness, connections, and GitHub contributions" },
    { name: "Recruitment Availability & Fast Response Telemetry", val: weights.engagement || 15, desc: "Tracks candidate notice intervals & fast replying hours" }
  ];

  // Draw simple table headers
  doc.setFillColor(241, 245, 249);
  doc.rect(marginX, posY, contentWidth, 8, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  setPrimaryColor();
  doc.text("Evaluation Category", marginX + 3, posY + 5.5);
  doc.text("Weight", marginX + 115, posY + 5.5, { align: "right" });
  doc.text("Technical Coverage Description", marginX + 120, posY + 5.5);
  
  posY += 8.5;

  weightsArr.forEach((w) => {
    checkPageBreak(8);
    // Row underline
    doc.setDrawColor(241, 245, 249);
    doc.setLineWidth(0.3);
    doc.line(marginX, posY, marginX + contentWidth, posY);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    setPrimaryColor();
    doc.text(w.name, marginX + 3, posY + 5.5);
    
    doc.setFont("helvetica", "bold");
    setAccentColor();
    doc.text(`${w.val}%`, marginX + 115, posY + 5.5, { align: "right" });

    doc.setFont("helvetica", "normal");
    setMutedColor();
    doc.text(w.desc, marginX + 120, posY + 5.5);

    posY += 7.5;
  });

  posY += 6;

  // Analytics Metrics Box
  checkPageBreak(65);
  drawHeading("Active Sourcing Directory Insights", 11);

  // Compute analytics from results
  const total = results.length;
  const strongMatches = results.filter(r => r.status === "match").length;
  const borderline = results.filter(r => r.status === "neutral").length;
  const unfit = results.filter(r => r.status === "unfit").length;
  
  let avgExp = 0;
  let avgNotice = 0;
  let avgExpectedSalaryMin = 0;
  let avgExpectedSalaryMax = 0;

  if (total > 0) {
    avgExp = results.reduce((sum, r) => sum + (r.candidate.profile.years_of_experience || 0), 0) / total;
    avgNotice = results.reduce((sum, r) => sum + (r.candidate.redrob_signals.notice_period_days || 0), 0) / total;
    avgExpectedSalaryMin = results.reduce((sum, r) => sum + (r.candidate.redrob_signals.expected_salary_range_inr_lpa.min || 0), 0) / total;
    avgExpectedSalaryMax = results.reduce((sum, r) => sum + (r.candidate.redrob_signals.expected_salary_range_inr_lpa.max || 0), 0) / total;
  }

  // Draw 2x3 metrics blocks in white with subtle shadow outlines
  const items = [
    { label: "Candidates Evaluated", val: `${total}`, sub: "Directory Pool" },
    { label: "Highly Sourced (Strong)", val: `${strongMatches}`, sub: `${Math.round((strongMatches/total)*100)}% Match Rate` },
    { label: "Potential Pipelines", val: `${borderline}`, sub: `${Math.round((borderline/total)*100)}% Backup Matches` },
    { label: "Avg Industry Experience", val: `${avgExp.toFixed(1)} Yrs`, sub: "Evaluated Tenure" },
    { label: "Average Notice Period", val: `${Math.round(avgNotice)} Days`, sub: "High Immediate Ratio" },
    { label: "Expected Annual Wage", val: `${Math.round(avgExpectedSalaryMin)} - ${Math.round(avgExpectedSalaryMax)} LPA`, sub: "Salary Margin Range" }
  ];

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(241, 245, 249);
  
  // Draw layout: 3 rows, 2 columns of metric squares
  const colW = (contentWidth - 6) / 2;
  const rowH = 12.5;

  for (let i = 0; i < items.length; i++) {
    const colIdx = i % 2;
    const rowIdx = Math.floor(i / 2);
    
    const cardX = marginX + (colIdx * (colW + 6));
    const cardY = posY + (rowIdx * (rowH + 3.5));
    
    doc.setFillColor(248, 250, 252);
    doc.rect(cardX, cardY, colW, rowH, "F");
    
    // Labels
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    setMutedColor();
    doc.text(items[i].label.toUpperCase(), cardX + 4, cardY + 4);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    setPrimaryColor();
    doc.text(items[i].val, cardX + 4, cardY + 8.5);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    setAccentColor();
    doc.text(items[i].sub, cardX + colW - 4, cardY + 8.5, { align: "right" });
  }

  posY += 3 * (rowH + 3.5) + 6;

  // End Page 2 Footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  setMutedColor();
  doc.text("Executive Sourcing Overview • Page 2 of 3", pageWidth / 2, pageHeight - 10, { align: "center" });

  // ==========================================
  // PAGE 3: THE PRECISION RANKED LIST
  // ==========================================
  doc.addPage();
  posY = 20;

  drawHeading("Section 3: Precision Sourced Candidate Shortlist", 12);
  
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  setPrimaryColor();
  const descS3 = "Below represents the finalized executive shortlist ordered by the harmonized score index. Profiles ranking at the top represent premium targets having complete mandatory skills match, stable career histories, immediate readiness periods, and verified by Gemini semantic screening.";
  const descS3Lines = doc.splitTextToSize(descS3, contentWidth);
  doc.text(descS3Lines, marginX, posY);
  posY += descS3Lines.length * 4 + 5;

  // Show Top 8 Candidates with rich structured panels including AI Explanations
  const displayResults = results.slice(0, 8); // Render top 8 beautifully

  displayResults.forEach((item, index) => {
    const cand = item.candidate;
    const blockHeight = 22; // Minimal compact height to fit up to 8 candidates elegantly
    checkPageBreak(blockHeight, "Candidate shortlists");

    // Draw Candidate Card Frame
    if (index < 3) {
      doc.setFillColor(245, 247, 250); // Top 3 highlighted with soft light blue grey
    } else {
      doc.setFillColor(255, 255, 255);
    }
    doc.setDrawColor(229, 231, 235);
    doc.setLineWidth(index < 3 ? 0.45 : 0.25);
    doc.rect(marginX, posY, contentWidth, blockHeight - 2, "FD");

    // Top 3 Badge accent
    if (index < 3) {
      doc.setFillColor(79, 70, 229); // Indigo for top candidates banner
      doc.rect(marginX, posY, 1.5, blockHeight - 2, "F");
    }

    // Rank & Name
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9.5);
    setPrimaryColor();
    doc.text(`${item.rank}. ${cand.profile.anonymized_name}`, marginX + 4, posY + 4.5);

    // Score Accent Badge
    const scoreColor = item.matchScore >= 78 ? [16, 185, 129] : item.matchScore >= 56 ? [245, 158, 11] : [239, 68, 68];
    doc.setFillColor(scoreColor[0], scoreColor[1], scoreColor[2]);
    doc.rect(marginX + contentWidth - 28, posY + 2.5, 24, 5, "F");
    
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8);
    doc.setTextColor(255, 255, 255);
    doc.text(`SCORE: ${item.matchScore}%`, marginX + contentWidth - 16, posY + 6, { align: "center" });

    // Job specs
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    setPrimaryColor();
    doc.text(`${cand.profile.current_title} • ${cand.profile.current_company}`, marginX + 4, posY + 9);

    // Meta items
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    setMutedColor();
    const metaStr = `Exp: ${cand.profile.years_of_experience} yrs  |  Salary Expectation: ${cand.redrob_signals.expected_salary_range_inr_lpa.min}-${cand.redrob_signals.expected_salary_range_inr_lpa.max} LPA  |  Notice Period: ${cand.redrob_signals.notice_period_days} Days  |  School: ${cand.education[0]?.institution || "Unknown"}`;
    doc.text(metaStr, marginX + 4, posY + 13);

    // AI explanation
    doc.setFont("helvetica", "italic");
    doc.setFontSize(8);
    doc.setTextColor(60, 60, 65);
    const summaryText = item.aiExplanation || "Candidate matches key skills, featuring stable portal reply habits.";
    const wrappedSummary = doc.splitTextToSize(`"${summaryText}"`, contentWidth - 10);
    doc.text(wrappedSummary.slice(0, 2), marginX + 4, posY + 16.5); // maximum two lines

    posY += blockHeight;
  });

  // Call Sign Out Off Signature
  checkPageBreak(15, "Authorization Sign Off");
  doc.setDrawColor(229, 231, 235);
  doc.setLineWidth(0.3);
  doc.line(marginX, posY + 3, marginX + contentWidth, posY + 3);
  
  posY += 6;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  setAccentColor();
  doc.text("OFFICIAL RELEASE SIGN-OFF:", marginX, posY + 3);
  
  doc.setFont("helvetica", "normal");
  setMutedColor();
  doc.text("System Authorized Matcher Key: VERIFIED_PORTAL_AUTOMATION_STAMP", marginX + 54, posY + 3);

  // End Page 3 Footer
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  setMutedColor();
  doc.text("Executive Sourcing Overview • Page 3 of 3", pageWidth / 2, pageHeight - 10, { align: "center" });

  // Out file trigger
  return doc;
}
