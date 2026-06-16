import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Sliders,
  Briefcase,
  GraduationCap,
  TrendingUp,
  UserCheck,
  FileSpreadsheet,
  Download,
  Terminal,
  Search,
  Play,
  Clock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  User,
  Heart,
  Award,
  AlertCircle,
  HelpCircle,
  Send,
  CheckCircle,
  ExternalLink,
  Target
} from "lucide-react";
import { PresetRole, RankedResult, Candidate } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { generateSourcingPDF } from "./utils/pdfGenerator";

// Pre-defined job template presets
const PRESET_ROLES: PresetRole[] = [
  {
    id: "ml_engineer",
    roleTitle: "Applied Machine Learning Engineer",
    department: "AI & Engineering",
    description: "We are seeking a senior Applied ML Engineer to build, evaluate, and scale our recommendation engines, search systems, and natural language model configurations. You will own the full deployment lifecycle, from offline model feature engineering to streaming vector indexing and real-time inference optimization. Ideal candidates possess a robust blend of technical engineering skills paired with a deep understanding of MLOps pipelines.",
    mandatorySkills: ["MLflow", "Pinecone", "FAISS", "Embeddings", "Hugging Face Transformers", "Sentence Transformers", "Search Engineer"],
    secondarySkills: ["Python", "Docker", "Kubernetes", "Speech Recognition", "scikit-learn", "Go"],
    preferredEducationTier: ["tier_1", "tier_2"]
  },
  {
    id: "fullstack",
    roleTitle: "Senior Full Stack SaaS Engineer",
    department: "Product Development",
    description: "Looking for an expert Full Stack Engineer to lead design and implementation of highly interactive, responsive administrative panels and SaaS platforms. Our product involves real-time dashboard visualization rendering, robust background server microservices, and persistent database schema management. Proficiency in React, TypeScript, Node.js, and multi-record SQL states has top-level priority.",
    mandatorySkills: ["React", "TypeScript", "Node.js", "PostgreSQL", "REST APIs", "Tailwind"],
    secondarySkills: ["Next.js", "Docker", "Redux", "Kafka", "GraphQL", "Spring Boot"],
    preferredEducationTier: ["tier_1", "tier_2", "tier_3"]
  },
  {
    id: "marketing",
    roleTitle: "Growth & Performance Marketing Manager",
    department: "Growth Operations",
    description: "We are looking for a highly analytical Marketing Manager to take charge of our global demand-generation funnel, brand-positioning identity, and audience acquisition metrics. Experience directing cross-functional designers, overseeing conversion rates, and optimizing customer acquisition costs (CAC) is paramount. Deep understanding of search engine optimization (SEO) and account-based email campaigns is preferred.",
    mandatorySkills: ["SEO", "Marketing", "B2B Marketing", "Performance Marketing", "Lead Generation"],
    secondarySkills: ["Figma", "Excel", "Salesforce CRM", "Google Analytics", "PowerPoint"],
    preferredEducationTier: ["tier_2", "tier_3", "tier_4"]
  },
  {
    id: "devops",
    roleTitle: "Specialist DevOps & Cloud Engineer",
    department: "Infrastructure Systems",
    description: "Seeking a DevOps Specialist to manage, automate, and reinforce our production orchestration, continuous delivery (CI/CD) pipelines, and server container clusters. You will be responsible for scaling multi-tenant Kubernetes namespaces, writing infrastructure-as-code modules via Terraform, and reducing our release failure rate of platform assets across AWS cloud networks.",
    mandatorySkills: ["Docker", "Kubernetes", "AWS", "Terraform", "CI/CD", "Infrastructure"],
    secondarySkills: ["Python", "gRPC", "Databricks", "Apache Beam", "Azure", "Go"],
    preferredEducationTier: ["tier_1", "tier_2"]
  },
  {
    id: "project_coordinator",
    roleTitle: "Agile Project Coordinator & Scrum Coach",
    department: "Delivery Management",
    description: "In search of an Agile Project Coordinator or Scrum Master to streamline development cycles, run daily standups, and resolve delivery bottlenecks. You will act as the principal facilitator between developers and corporate product leadership, tracking velocity logs, managing tasks in Jira, and ensuring seamless cross-module workflows.",
    mandatorySkills: ["Scrum", "Jira", "Agile Methodologies", "Project Tracking", "Scrum Master"],
    secondarySkills: ["PowerPoint", "Excel", "Project Management", "Support"],
    preferredEducationTier: ["tier_3", "tier_4"]
  }
];

// Pre-defined slides explaining the approach
const SLIDES = [
  {
    title: "Project Overview",
    subtitle: "TalentMatch AI — Beyond Simple Keyword Screening",
    points: [
      {
        head: "The Hiring Core Challenge",
        desc: "Traditional ATS screeners look for dry, exact keywords. They discard highly active, passionate self-learners or fail to interpret non-traditional career paths with equivalent high alignment on skills."
      },
      {
        head: "Our Solution Persona",
        desc: "A fully unified candidate matching workspace. Synthesizes hard skills (proficiency, tenure), educational tiers, current titles, and Redrob behavioral signals to deliver high-quality, recruiter-verified candidate directories."
      },
      {
        head: "Core Submissions Fulfilled",
        desc: "1. Fully functional, clean full-stack application. 2. Interactive embedded slide deck explaining methodology. 3. Instant downloadable candidate ranked CSV shortlisted output in prescribed format."
      }
    ],
    footer: "RedRob Matcher: Intelligent, precise candidate matching."
  },
  {
    title: "Philosophy & Rationale",
    subtitle: "Understanding Candidate Versatility & Signals",
    points: [
      {
        head: "Architectural Honesty",
        desc: "No mock metrics or low-value telemetry lines in our margins. Every visual card coordinates meaningful features: candidate longevity, salary trends, notice constraints, and certified competencies."
      },
      {
        head: "Holistic Candidate Evaluation",
        desc: "Rather than simply extracting words, we map candidates across four dimensions: Professional Competency (Skills), Career Stability (Experience), Academic Rigor (Education Range), and Portal Interest (Platform Activity & Availability)."
      },
      {
        head: "Signals that Matter",
        desc: "Looking heavily at notice periods—where '0-30 days immediate availability' receives score multipliers—andexpected salary limits to help recruiters strike optimal negotiation margins first."
      }
    ],
    footer: "Moving beyond vocabulary matching, into systemic candidate reasoning."
  },
  {
    title: "Hybrid Screening Engine",
    subtitle: "Mathematical Filters Married with Generative LLM Reasoning",
    points: [
      {
        head: "Two-Tiered Evaluation Architecture",
        desc: "Running expensive real-time LLM evaluations on all fifty candidates sequentially is slow, cost-prohibitive, and vulnerable to throttling. We solve this leveraging our Tiered High-Pass Filter workflow."
      },
      {
        head: "Tier 1: High-Speed Mathematical Core",
        desc: "Every candidate undergoes mathematical scoring over their skills roster, cumulative career durations, education weights, availability profiles, and response response rates."
      },
      {
        head: "Tier 2: Generative Semantic Analysis",
        desc: "The Top 15 shortlisted candidates are submitted to Google's Gemini-3.5-flash for reasoning. Generates precise fit scores based on previous role descriptions, summaries, and outputs detailed textual, human-grade matching summaries."
      }
    ],
    footer: "Blended Score formula = 75% Math Framework + 25% Gemini Reasoning."
  },
  {
    title: "Mathematical Scoring Model",
    subtitle: "How Weights, proficiencies, and metrics are calculated",
    points: [
      {
        head: "Skills Competency Engine (35%)",
        desc: "Scores mandatory and secondary skills. Weighs proficiency: Expert gives 100%, Advanced gives 85%, Intermediate gives 60%, and Beginner gives 30%. Also rewards deep tenure in core skills."
      },
      {
        head: "Years of Experience & Track Match (25%)",
        desc: "Evaluates years of tenure. Current titles matching JD requirements receive substantial boosts. Past career histories are crawled to award extra points for career longevity."
      },
      {
        head: "Academic Tier Weighing (10%)",
        desc: "Institutions are tiered: Tier-1 scores 100%, Tier-2 scores 85%, Tier-3 scores 70%, and Tier-4 scores 55%. Graduate certifications (Masters, Ph.D) provide an extra 10% academic multiplier."
      }
    ],
    footer: "Fully adjustable sliders allow recruiters to override weights dynamically."
  },
  {
    title: "Availability & Activity Signals",
    subtitle: "Filtering by Recruitment Readiness & Sourcing Health",
    points: [
      {
        head: "Commitment and Availability (15%)",
        desc: "Expected Salary margins are weighed against industry benchmarks. Immediate notice periods receive score boosts; long notice times (e.g. 150 days) receive lower weights."
      },
      {
        head: "Platform & Engagement Indicators (15%)",
        desc: "Considers candidate profile completeness, connection counts, recruiter response rates, and interview completion levels. Highlights reliable candidates with higher commitment."
      },
      {
        head: "Engineering Signal Score Integration",
        desc: "Integrates real GitHub activity scores and Linkedin validation. Assures that technical candidates possess verifiable open-source presence or professional verification flags."
      }
    ],
    footer: "Actionable hiring outcomes, designed with pristine precision."
  }
];

export default function App() {
  const [selectedPreset, setSelectedPreset] = useState<PresetRole>(PRESET_ROLES[0]);
  const [jobDescription, setJobDescription] = useState<string>(PRESET_ROLES[0].description);
  const [mandatoryInput, setMandatoryInput] = useState<string>("");
  const [secondaryInput, setSecondaryInput] = useState<string>("");

  const [mandatorySkills, setMandatorySkills] = useState<string[]>(PRESET_ROLES[0].mandatorySkills);
  const [secondarySkills, setSecondarySkills] = useState<string[]>(PRESET_ROLES[0].secondarySkills);

  // Sliders for dynamic weights
  const [weightSkills, setWeightSkills] = useState<number>(35);
  const [weightExperience, setWeightExperience] = useState<number>(25);
  const [weightEducation, setWeightEducation] = useState<number>(10);
  const [weightActivity, setWeightActivity] = useState<number>(15);
  const [weightEngagement, setWeightEngagement] = useState<number>(15);

  const [results, setResults] = useState<RankedResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"ranking" | "slides" | "export">("ranking");

  // Slide Deck state
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Selected candidate for Side Inspection Details
  const [selectedCandidateResult, setSelectedCandidateResult] = useState<RankedResult | null>(null);

  // Initial candidate load
  useEffect(() => {
    handleRunScreener();
  }, []);

  // Update presets when user switches preset roles
  const handlePresetChange = (preset: PresetRole) => {
    setSelectedPreset(preset);
    setJobDescription(preset.description);
    setMandatorySkills(preset.mandatorySkills);
    setSecondarySkills(preset.secondarySkills);
  };

  const handleAddMandatorySkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (mandatoryInput.trim() && !mandatorySkills.includes(mandatoryInput.trim())) {
      setMandatorySkills([...mandatorySkills, mandatoryInput.trim()]);
      setMandatoryInput("");
    }
  };

  const handleAddSecondarySkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (secondaryInput.trim() && !secondarySkills.includes(secondaryInput.trim())) {
      setSecondarySkills([...secondarySkills, secondaryInput.trim()]);
      setSecondaryInput("");
    }
  };

  const handleRemoveMandatory = (skill: string) => {
    setMandatorySkills(mandatorySkills.filter((s) => s !== skill));
  };

  const handleRemoveSecondary = (skill: string) => {
    setSecondarySkills(secondarySkills.filter((s) => s !== skill));
  };

  const handleRunScreener = async () => {
    setLoading(true);
    // Auto clear profile inspector to avoid stale views
    setSelectedCandidateResult(null);

    try {
      const response = await fetch("/api/rank", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jobDescription,
          mandatorySkills,
          secondarySkills,
          weightSkills,
          weightExperience,
          weightEducation,
          weightActivity,
          weightEngagement,
        }),
      });
      const data = await response.json();
      if (data && data.results) {
        setResults(data.results);
      }
    } catch (error) {
      console.error("Screening request failed:", error);
    } finally {
      setLoading(false);
    }
  };

  // Trigger browser download of CSV
  const handleDownloadCSV = async () => {
    if (results.length === 0) return;
    try {
      const response = await fetch("/api/download-csv", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ results }),
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `redrob_ranked_shortlist_${selectedPreset.id}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (error) {
      console.error("Export CSV failed:", error);
    }
  };

  // Trigger PDF file generation & download of Sourcing Insights and Overview
  const handleDownloadPDF = () => {
    if (results.length === 0) return;
    try {
      const doc = generateSourcingPDF({
        presetRole: selectedPreset,
        mandatorySkills,
        secondarySkills,
        weights: {
          skills: weightSkills,
          experience: weightExperience,
          education: weightEducation,
          activity: weightActivity,
          engagement: weightEngagement,
        },
        results: results,
        generationDate: new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
      doc.save(`TalentMatch_Sourcing_Report_${selectedPreset.id}.pdf`);
    } catch (error) {
      console.error("Export PDF failed:", error);
    }
  };

  // Math helpers for showing weights sum validation
  const weightsSum = weightSkills + weightExperience + weightEducation + weightActivity + weightEngagement;

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#E0E0E6] flex flex-col font-sans transition-colors duration-200">
      {/* Premium Top Navigation Bar */}
      <header className="bg-[#0F0F12]/95 border-b border-white/10 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-600/10">
              <Sparkles className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-bold font-display tracking-tight text-white">TalentMatch AI</h1>
                <span className="text-[10px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30 shadow-sm">
                  Full Stack
                </span>
              </div>
              <p className="text-xs text-gray-400 font-medium font-sans">
                Corporate Screening & Precision Sourcing Engine
              </p>
            </div>
          </div>

          {/* Sourcing Tabs Navigation */}
          <div className="flex items-center space-x-2 bg-white/5 p-1.5 rounded-xl border border-white/10">
            <button
              onClick={() => setActiveTab("ranking")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-150 flex items-center space-x-2 ${
                activeTab === "ranking"
                  ? "bg-[#0F0F12] text-white border border-white/10 shadow-sm"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Ranked Shortlist</span>
            </button>
            <button
              onClick={() => setActiveTab("slides")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-150 flex items-center space-x-2 ${
                activeTab === "slides"
                  ? "bg-[#0F0F12] text-white border border-white/10 shadow-sm"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-indigo-400" />
              <span>Approach Presentation</span>
            </button>
            <button
              onClick={() => setActiveTab("export")}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all duration-150 flex items-center space-x-2 ${
                activeTab === "export"
                  ? "bg-[#0F0F12] text-white border border-white/10 shadow-sm"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              <Download className="w-3.5 h-3.5 text-emerald-400" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Sourcing Canvas Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Setup Workspace Panel (Occupies 5 columns of 12) */}
        <section className="col-span-1 lg:col-span-5 flex flex-col space-y-6">
          
          {/* Preset templates selector widget */}
          <div className="bg-[#0D0D10] rounded-2xl border border-white/5 shadow-lg p-6">
            <h2 className="text-sm uppercase tracking-wider font-bold text-gray-500 font-display mb-4 flex items-center space-x-2">
              <Target className="w-4 h-4 text-indigo-400" />
              <span>Preset Corporate Roles</span>
            </h2>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {PRESET_ROLES.map((role) => {
                const isSelected = selectedPreset.id === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => handlePresetChange(role)}
                    className={`w-full text-left p-3.5 rounded-xl border transition-all duration-150 flex flex-col space-y-1 ${
                      isSelected
                        ? "bg-indigo-600 border-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                        : "bg-white/[0.02] border-white/5 hover:bg-white/5 hover:border-white/10 text-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-bold font-display tracking-tight">{role.roleTitle}</span>
                      <span
                        className={`text-[9px] font-mono px-2 py-0.5 rounded-md ${
                          isSelected ? "bg-indigo-700 text-amber-200" : "bg-white/10 text-gray-400"
                        }`}
                      >
                        {role.department}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Job description & Hard criteria definitions card */}
          <div className="bg-[#0D0D10] rounded-2xl border border-white/5 shadow-lg p-6 flex flex-col space-y-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <h2 className="text-sm font-bold text-white font-display">
                Job Sourcing Criteria
              </h2>
              <span className="text-[10px] text-gray-500 font-mono">
                Manual inputs allowed
              </span>
            </div>

            {/* JD text box editor */}
            <div className="flex flex-col space-y-1.5">
              <label className="text-xs font-semibold text-gray-300">
                Paste Job Description
              </label>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the corporate role J.D. details here..."
                rows={4}
                className="w-full text-xs p-3 border border-white/10 rounded-xl bg-white/5 text-gray-200 focus:bg-[#0F0F12] focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-150 focus:outline-none"
              />
            </div>

            {/* Mandatory skills criteria setup */}
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-semibold text-gray-300">
                Core Mandatory Skills
              </label>
              <form onSubmit={handleAddMandatorySkill} className="flex space-x-1.5">
                <input
                  type="text"
                  value={mandatoryInput}
                  onChange={(e) => setMandatoryInput(e.target.value)}
                  placeholder="e.g. Pinecone, PostgreSQL, React..."
                  className="flex-1 text-xs p-2 px-3 border border-white/10 rounded-lg bg-white/5 text-gray-200 focus:bg-[#0F0F12] focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold transition"
                >
                  Add
                </button>
              </form>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {mandatorySkills.length === 0 ? (
                  <span className="text-[10px] text-gray-500 italic">No mandatory skills set</span>
                ) : (
                  mandatorySkills.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center space-x-1 text-[10px] font-semibold bg-indigo-500/10 text-indigo-300 px-2 py-1 rounded-md border border-indigo-500/30"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveMandatory(tag)}
                        className="w-3.5 h-3.5 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white"
                      >
                        &times;
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>

            {/* Secondary skills criteria setup */}
            <div className="flex flex-col space-y-2">
              <label className="text-xs font-semibold text-gray-300">
                Secondary/Preferred Skills
              </label>
              <form onSubmit={handleAddSecondarySkill} className="flex space-x-1.5">
                <input
                  type="text"
                  value={secondaryInput}
                  onChange={(e) => setSecondaryInput(e.target.value)}
                  placeholder="e.g. AWS, Python, Kubernetes..."
                  className="flex-1 text-xs p-2 px-3 border border-white/10 rounded-lg bg-white/5 text-gray-200 focus:bg-[#0F0F12] focus:outline-none focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  className="px-3 bg-white/10 hover:bg-white/20 text-gray-200 rounded-lg text-xs font-semibold transition border border-white/5"
                >
                  Add
                </button>
              </form>
              <div className="flex flex-wrap gap-1.5 pt-1">
                {secondarySkills.length === 0 ? (
                  <span className="text-[10px] text-gray-500 italic">No secondary skills set</span>
                ) : (
                  secondarySkills.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center space-x-1 text-[10px] font-semibold bg-white/5 text-gray-300 px-2.5 py-1 rounded-md border border-white/10"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveSecondary(tag)}
                        className="w-3.5 h-3.5 rounded-full hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white"
                      >
                        &times;
                      </button>
                    </span>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Model Weights Fine-Tuning Slider Block */}
          <div className="bg-[#0D0D10] rounded-2xl border border-white/5 shadow-lg p-6 flex flex-col space-y-4">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <h2 className="text-sm font-bold text-white font-display flex items-center space-x-1.5">
                <Sliders className="w-4 h-4 text-indigo-400" />
                <span>Adjust Score Weights</span>
              </h2>
              <div className="flex items-center space-x-1">
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full ${
                  weightsSum === 100 ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-400 border border-rose-500/20"
                }`}>
                  Sum: {weightsSum}%
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {/* Skills weight */}
              <div className="flex flex-col space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-medium">Professional Skills (Mandatory/Secondary)</span>
                  <span className="font-mono font-bold text-indigo-400">{weightSkills}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="5"
                  value={weightSkills}
                  onChange={(e) => setWeightSkills(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Experience weight */}
              <div className="flex flex-col space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-medium">Job Experience & Recency Tenure</span>
                  <span className="font-mono font-bold text-indigo-400">{weightExperience}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="50"
                  step="5"
                  value={weightExperience}
                  onChange={(e) => setWeightExperience(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Education tier weight */}
              <div className="flex flex-col space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-medium">Academic Institute Tiers (T1-T4)</span>
                  <span className="font-mono font-bold text-indigo-400">{weightEducation}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="40"
                  step="5"
                  value={weightEducation}
                  onChange={(e) => setWeightEducation(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Active signals weight */}
              <div className="flex flex-col space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-medium">Platform Activity (Views, GitHub, completeness)</span>
                  <span className="font-mono font-bold text-indigo-400">{weightActivity}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="5"
                  value={weightActivity}
                  onChange={(e) => setWeightActivity(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Engagement signals weight */}
              <div className="flex flex-col space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-medium">Recruitment Readiness (Notice period, Expected salary)</span>
                  <span className="font-mono font-bold text-indigo-400">{weightEngagement}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="5"
                  value={weightEngagement}
                  onChange={(e) => setWeightEngagement(parseInt(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>
            </div>

            {weightsSum !== 100 && (
              <p className="text-[10px] text-amber-300 font-medium flex items-center space-x-1 bg-amber-500/10 p-2.5 rounded-lg border border-amber-500/20">
                <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 text-amber-400" />
                <span>Notice: It is highly recommended that adjust weights to total exactly 100% to ensure correct index normalization.</span>
              </p>
            )}

            {/* Run screener button */}
            <button
              onClick={handleRunScreener}
              disabled={loading}
              className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-[#1f1f2e] disabled:text-gray-500 text-white p-3.5 rounded-xl text-xs font-bold transition duration-150 flex items-center justify-center space-x-2.5 shadow-md shadow-indigo-600/15 active:scale-[0.99] disabled:scale-100 cursor-pointer disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Iterating Algorithmic Weights & AI Evaluation...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-white fill-white" />
                  <span>Execute Sourcing & Rank Candidates</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* Right Side View: Details, Presentation or Export Tab (Occupies 7 columns) */}
        <section className="col-span-1 lg:col-span-7 flex flex-col space-y-6 min-h-[600px]">

          {/* TAB 1: RANKED CANDIDATE LIST */}
          {activeTab === "ranking" && (
            <div className="flex-1 flex flex-col space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h2 className="text-base font-bold text-white font-display">
                    Candidate Shortlist Dashboard
                  </h2>
                  <p className="text-xs text-gray-400">
                    Showing {results.length} ranked candidate matching profiles
                  </p>
                </div>
                {results.length > 0 && (
                  <button
                    onClick={handleDownloadCSV}
                    className="flex items-center space-x-1.5 px-3 py-1.5 border border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/25 text-xs font-semibold rounded-lg transition"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Shortlist</span>
                  </button>
                )}
              </div>

              {loading ? (
                <div className="flex-1 flex flex-col items-center justify-center p-12 bg-[#0D0D10] rounded-2xl border border-white/5">
                  <div className="w-10 h-10 border-4 border-white/10 border-t-indigo-500 rounded-full animate-spin mb-4" />
                  <p className="text-xs text-white font-semibold">Running Hybrid Screening Algorithm...</p>
                  <p className="text-[10px] text-gray-400 max-w-xs text-center mt-1">
                    Calculating structural criteria weights, evaluating title relevance, and querying Gemini-3.5-flash for the top tier profiles semantic analysis.
                  </p>
                </div>
              ) : results.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center p-12 bg-[#0D0D10] rounded-2xl border border-white/5 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 mb-4">
                    <User className="w-6 h-6" />
                  </div>
                  <h3 className="text-sm font-bold text-white">No candidates processed yet</h3>
                  <p className="text-xs text-gray-400 max-w-sm mt-1 mb-4">
                    Enter your Job Sourcing requirements or choose a predefined preset, then execute the screening engine.
                  </p>
                  <button
                    onClick={handleRunScreener}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg transition shadow-lg shadow-indigo-600/15"
                  >
                    Load Initial Sourcing Directory
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 max-h-[750px] overflow-y-auto pr-1">
                  {results.map((item) => {
                    const candidate = item.candidate;
                    const isSelected = selectedCandidateResult?.candidate.candidate_id === candidate.candidate_id;
                    
                    let badgeColor = "bg-rose-500/10 text-rose-400 border-rose-500/20";
                    if (item.status === "match") badgeColor = "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
                    else if (item.status === "neutral") badgeColor = "bg-amber-500/10 text-amber-400 border-amber-500/20";

                    return (
                      <div
                        key={candidate.candidate_id}
                        onClick={() => setSelectedCandidateResult(item)}
                        className={`p-4 bg-[#0D0D10]/40 rounded-2xl border transition-all duration-150 cursor-pointer flex items-start justify-between relative group ${
                          isSelected
                            ? "ring-2 ring-indigo-500 border-transparent bg-indigo-500/10 shadow-lg shadow-indigo-500/10"
                            : "border-white/5 hover:border-white/10 hover:bg-[#0D0D10] hover:shadow-sm"
                        }`}
                      >
                        <div className="flex items-start space-x-3.5 flex-1 pr-4">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs ${
                            isSelected ? "bg-indigo-600 text-white animate-pulse" : "bg-white/5 text-gray-400"
                          }`}>
                            #{item.rank}
                          </div>
                          <div className="space-y-1 text-left">
                            <div className="flex items-center space-x-2">
                              <span className="text-xs font-bold text-white font-display">
                                {candidate.profile.anonymized_name}
                              </span>
                              <span className="text-[10px] font-mono text-gray-400">
                                {candidate.candidate_id}
                              </span>
                              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full border ${badgeColor}`}>
                                {item.status === "match" ? "Strong Fit" : item.status === "neutral" ? "Potential" : "Low Overlap"}
                              </span>
                            </div>
                            <p className="text-xs font-semibold text-gray-300 font-sans">
                              {candidate.profile.current_title} • {candidate.profile.current_company}
                            </p>
                            <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-sans">
                              <span>Exp: {candidate.profile.years_of_experience} yrs</span>
                              <span>•</span>
                              <span>Expected Salary: {candidate.redrob_signals.expected_salary_range_inr_lpa.min} - {candidate.redrob_signals.expected_salary_range_inr_lpa.max} LPA</span>
                              <span>•</span>
                              <span>Notice: {candidate.redrob_signals.notice_period_days} days</span>
                            </div>
                            <p className="text-[11px] text-gray-300 line-clamp-2 italic pt-1 font-sans font-style-italic">
                              "{item.aiExplanation}"
                            </p>
                          </div>
                        </div>

                        {/* Match score Badge */}
                        <div className="flex flex-col items-end justify-center min-w-[70px] space-y-1.5">
                          <span className="text-[10px] font-mono font-bold text-gray-400">Score</span>
                          <span className={`text-base font-extrabold font-display ${
                            item.matchScore >= 78 ? "text-emerald-400" : item.matchScore >= 56 ? "text-amber-400" : "text-rose-400"
                          }`}>
                            {item.matchScore}%
                          </span>
                          <span className="text-[9px] text-indigo-400 flex items-center space-x-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <span>Inspect</span>
                            <ArrowRight className="w-2.5 h-2.5" />
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: INTERACTIVE SLIDE DECK (Approach/PPT) */}
          {activeTab === "slides" && (
            <div className="flex-1 flex flex-col space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 flex-wrap gap-2">
                <div>
                  <h2 className="text-base font-bold text-white font-display">
                    Interactive Approach Slide Presentation
                  </h2>
                  <p className="text-xs text-gray-400">
                    Our methodological architecture & evaluation framework
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  {results.length > 0 && (
                    <button
                      onClick={handleDownloadPDF}
                      className="flex items-center space-x-1.5 px-3 py-1.5 border border-indigo-500/30 bg-indigo-500/10 text-indigo-200 hover:bg-indigo-500/25 text-xs font-semibold rounded-lg transition"
                    >
                      <Download className="w-3.5 h-3.5 text-amber-300" />
                      <span>Download Executive PDF</span>
                    </button>
                  )}
                  <span className="text-xs font-mono bg-white/5 text-gray-300 border border-white/10 px-3 py-1.5 rounded-lg">
                    Deck Slide {currentSlide + 1} of {SLIDES.length}
                  </span>
                </div>
              </div>

              {/* Slide Presentation Frame */}
              <div className="flex-1 bg-neutral-950 text-white rounded-3xl border border-neutral-800 p-8 shadow-xl flex flex-col justify-between min-h-[460px] relative overflow-hidden">
                
                {/* Decorative retro coordinate lines - subtle and aesthetic */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-radial from-neutral-800/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-radial from-neutral-800/10 to-transparent pointer-events-none" />

                <div className="space-y-4 pr-4">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
                    <span className="text-[10px] uppercase font-mono tracking-widest text-amber-400 font-bold">
                      TalentMatch AI Slide Deck
                    </span>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold font-display tracking-tight text-white">
                      {SLIDES[currentSlide].title}
                    </h2>
                    <p className="text-xs font-semibold text-neutral-400 mt-1 font-sans">
                      {SLIDES[currentSlide].subtitle}
                    </p>
                  </div>

                  {/* Bullet points mapping */}
                  <div className="pt-6 space-y-5">
                    {SLIDES[currentSlide].points.map((pt, idx) => (
                      <div key={idx} className="flex items-start space-x-3 text-left">
                        <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                        <div className="space-y-1">
                          <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-tight">{pt.head}</h4>
                          <p className="text-xs text-neutral-400 leading-relaxed font-sans">{pt.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-neutral-800 pt-5 flex items-center justify-between text-[11px] text-neutral-500 font-sans mt-6">
                  <span>{SLIDES[currentSlide].footer}</span>
                  <span>Slide {currentSlide + 1} • RedRob Matcher</span>
                </div>
              </div>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setCurrentSlide((p) => Math.max(0, p - 1))}
                  disabled={currentSlide === 0}
                  className="px-4 py-2 border border-white/10 bg-white/5 rounded-xl text-gray-300 hover:bg-white/10 disabled:opacity-50 text-xs font-semibold flex items-center space-x-2 transition cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Slide</span>
                </button>
                <div className="flex space-x-1.5">
                  {SLIDES.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        currentSlide === idx ? "bg-indigo-500 w-4" : "bg-white/10"
                      }`}
                    />
                  ))}
                </div>
                <button
                  onClick={() => setCurrentSlide((p) => Math.min(SLIDES.length - 1, p + 1))}
                  disabled={currentSlide === SLIDES.length - 1}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center space-x-2 transition cursor-pointer shadow-lg shadow-indigo-600/15"
                >
                  <span>Next Slide</span>
                  <ChevronRight className="w-4 h-4 text-amber-300" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: EXPORT CENTER */}
          {activeTab === "export" && (
            <div className="flex-1 flex flex-col space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div>
                  <h2 className="text-base font-bold text-white font-display">
                    Sourcing Shortlist Export Center
                  </h2>
                  <p className="text-xs text-gray-400">
                    Acquire corporate CSV outputs and executive PDF portfolios
                  </p>
                </div>
              </div>

              {results.length === 0 ? (
                <div className="bg-[#0D0D10] rounded-2xl border border-white/5 p-12 text-center flex flex-col items-center justify-center flex-1 space-y-4 shadow-lg">
                  <AlertCircle className="w-12 h-12 text-amber-400" />
                  <h3 className="text-sm font-bold text-white">No screening results processed yet</h3>
                  <p className="text-xs text-gray-400 max-w-sm mt-1 mb-2 font-sans">
                    Please run your candidate screening search first, then return here to export your raw files and executive reports.
                  </p>
                  <button
                    onClick={handleRunScreener}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg transition shadow-lg"
                  >
                    Load & Screen Candidates
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">
                  {/* CSV Export Card */}
                  <div className="bg-[#0D0D10] rounded-2xl border border-white/5 p-6 flex flex-col justify-between space-y-6 shadow-lg">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center border border-emerald-500/20 shadow-sm">
                        <FileSpreadsheet className="w-6 h-6" />
                      </div>
                      <div className="space-y-1.5 text-left">
                        <h3 className="text-sm font-bold text-white font-display">
                          Candidate Shortlist Spreadsheet
                        </h3>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                          Download the complete candidate list formatted in structured corporate CSV, ready to import directly into generic HR databases or custom screening tools.
                        </p>
                      </div>
                      <div className="border border-white/5 bg-[#0F0F12] p-3 rounded-lg text-left font-mono text-[9px] text-gray-400 space-y-1">
                        <p className="font-bold border-b border-white/10 pb-1 mb-1 text-emerald-400">CSV SCHEMA PREVIEW:</p>
                        <p className="truncate">Rank,Candidate ID,Name,Current Title,Current Company,Years of Experience...</p>
                        <p className="truncate">1,"CAND_0000001","Rahul Joshi","Project Manager","Wipro",14.5...</p>
                      </div>
                    </div>
                    <button
                      onClick={handleDownloadCSV}
                      className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 shadow-lg shadow-emerald-500/15"
                    >
                      <Download className="w-4 h-4" />
                      <span>Generate Shortlist CSV File</span>
                    </button>
                  </div>

                  {/* PDF Export Card */}
                  <div className="bg-[#0D0D10] rounded-2xl border border-[#4F46E5]/15 p-6 flex flex-col justify-between space-y-6 shadow-lg">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center border border-indigo-500/20 shadow-sm col-span-1">
                        <Sparkles className="w-6 h-6 text-amber-400 animate-pulse" />
                      </div>
                      <div className="space-y-1.5 text-left">
                        <h3 className="text-sm font-bold text-white font-display">
                          Executive Project PDF Portfolio
                        </h3>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-sans">
                          Generate a premium executive-ready PDF document including active setup parameters, dynamic metric distribution statistics, algorithm slider weights, and qualitative candidate profiling files.
                        </p>
                      </div>
                      <div className="border border-indigo-500/10 bg-[#0F0F12] p-3 rounded-lg text-left font-mono text-[9px] text-gray-400 space-y-1">
                        <p className="font-bold border-b border-indigo-500/15 pb-1 mb-1 text-indigo-400">PDF INSIGHT PORTFOLIO:</p>
                        <p>• Section 1: Strategic Methodology & Challenges</p>
                        <p>• Section 2: Weight Configuration & Sourcing Analytics</p>
                        <p>• Section 3: Priority Shortlists with Gen AI Summaries</p>
                      </div>
                    </div>
                    <button
                      onClick={handleDownloadPDF}
                      className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 shadow-lg shadow-indigo-600/15 hover:scale-[1.01]"
                    >
                      <Download className="w-4 h-4 text-amber-300" />
                      <span>Generate Executive PDF Report</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* SIDE INFORMATION PANEL DRAWER: INSPECT CANDIDATE */}
          <AnimatePresence>
            {selectedCandidateResult && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 15 }}
                className="bg-[#0D0D10] rounded-3xl border border-white/10 shadow-2xl p-6 text-left flex flex-col space-y-6 overflow-hidden min-h-[580px]"
              >
                {/* Drawer close and metadata bar */}
                <div className="flex items-center justify-between border-b border-white/5 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono font-bold bg-indigo-600 text-white px-2.5 py-1 rounded-md">
                      RANK #{selectedCandidateResult.rank}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">
                      ID: {selectedCandidateResult.candidate.candidate_id}
                    </span>
                  </div>
                  <button
                    onClick={() => setSelectedCandidateResult(null)}
                    className="text-xs font-semibold text-gray-400 hover:text-white px-2.5 py-1 rounded-lg hover:bg-white/5 transition"
                  >
                    Close Panels
                  </button>
                </div>

                {/* Candidate header details */}
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h3 className="text-xl font-bold text-white font-display">
                      {selectedCandidateResult.candidate.profile.anonymized_name}
                    </h3>
                    <p className="text-xs text-gray-400 font-medium">
                      {selectedCandidateResult.candidate.profile.headline}
                    </p>
                    <div className="flex items-center space-x-2 text-[10px] text-gray-400 font-medium font-sans">
                      <span className="text-gray-400">{selectedCandidateResult.candidate.profile.location}, {selectedCandidateResult.candidate.profile.country}</span>
                      <span>•</span>
                      <span className="text-gray-400 font-sans">Company size: {selectedCandidateResult.candidate.profile.current_company_size}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-medium text-gray-500 uppercase tracking-widest block font-mono">Blended Match</span>
                    <span className={`text-3xl font-black font-display tracking-tight ${
                      selectedCandidateResult.matchScore >= 78 ? "text-emerald-400" : selectedCandidateResult.matchScore >= 56 ? "text-amber-400" : "text-rose-400"
                    }`}>
                      {selectedCandidateResult.matchScore}%
                    </span>
                  </div>
                </div>

                {/* AI Screening match summary text block */}
                <div className="bg-indigo-500/5 border border-indigo-500/20 p-4.5 rounded-2xl space-y-2">
                  <h4 className="text-xs font-bold text-indigo-300 font-display flex items-center space-x-1.5 uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Gemini AI Fit Summary</span>
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed italic font-sans font-medium">
                    "{selectedCandidateResult.aiExplanation}"
                  </p>
                </div>

                {/* Grid matching breakdown score indicators */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  
                  <div className="p-3 border border-white/5 bg-[#0F0F12] rounded-xl flex flex-col justify-between space-y-1">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase">Skills Overlay</span>
                    <div className="flex items-end justify-between">
                      <span className="text-sm font-bold text-white">{selectedCandidateResult.scoreBreakdown.skillsScore}%</span>
                      <span className="text-[9px] text-gray-500 font-mono">Weight: {weightSkills}%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                      <div className="bg-indigo-505 h-full rounded-full" style={{ width: `${selectedCandidateResult.scoreBreakdown.skillsScore}%` }} />
                    </div>
                  </div>

                  <div className="p-3 border border-white/5 bg-[#0F0F12] rounded-xl flex flex-col justify-between space-y-1">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase">Tenure Longevity</span>
                    <div className="flex items-end justify-between">
                      <span className="text-sm font-bold text-white">{selectedCandidateResult.scoreBreakdown.experienceScore}%</span>
                      <span className="text-[9px] text-gray-500 font-mono">Weight: {weightExperience}%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                      <div className="bg-indigo-505 h-full rounded-full" style={{ width: `${selectedCandidateResult.scoreBreakdown.experienceScore}%` }} />
                    </div>
                  </div>

                  <div className="p-3 border border-white/5 bg-[#0F0F12] rounded-xl flex flex-col justify-between space-y-1">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase">Academic Index</span>
                    <div className="flex items-end justify-between">
                      <span className="text-sm font-bold text-white">{selectedCandidateResult.scoreBreakdown.educationScore}%</span>
                      <span className="text-[9px] text-gray-500 font-mono">Weight: {weightEducation}%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                      <div className="bg-indigo-505 h-full rounded-full" style={{ width: `${selectedCandidateResult.scoreBreakdown.educationScore}%` }} />
                    </div>
                  </div>

                  <div className="p-3 border border-white/5 bg-[#0F0F12] rounded-xl flex flex-col justify-between space-y-1">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase">Active signals</span>
                    <div className="flex items-end justify-between">
                      <span className="text-sm font-bold text-white">{selectedCandidateResult.scoreBreakdown.activitySignalsScore}%</span>
                      <span className="text-[9px] text-gray-500 font-mono">Weight: {weightActivity}%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                      <div className="bg-indigo-505 h-full rounded-full" style={{ width: `${selectedCandidateResult.scoreBreakdown.activitySignalsScore}%` }} />
                    </div>
                  </div>

                  <div className="p-3 border border-white/5 bg-[#0F0F12] rounded-xl flex flex-col justify-between space-y-1">
                    <span className="text-[10px] text-gray-400 font-mono font-bold uppercase">Engagement rate</span>
                    <div className="flex items-end justify-between">
                      <span className="text-sm font-bold text-white">{selectedCandidateResult.scoreBreakdown.engagementSignalsScore}%</span>
                      <span className="text-[9px] text-gray-500 font-mono">Weight: {weightEngagement}%</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                      <div className="bg-indigo-505 h-full rounded-full" style={{ width: `${selectedCandidateResult.scoreBreakdown.engagementSignalsScore}%` }} />
                    </div>
                  </div>

                  <div className="p-3 border border-white/5 bg-[#0F0F12] rounded-xl flex flex-col justify-between space-y-1">
                    <span className="text-[10px] text-amber-500 font-mono font-bold uppercase flex items-center space-x-1">
                      <Sparkles className="w-3 h-3" />
                      <span>Semantic Score</span>
                    </span>
                    <div className="flex items-end justify-between">
                      <span className="text-sm font-bold text-amber-400">{selectedCandidateResult.scoreBreakdown.semanticRelevanceScore}%</span>
                      <span className="text-[9px] text-gray-500 font-mono">Bonus Blend</span>
                    </div>
                    <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${selectedCandidateResult.scoreBreakdown.semanticRelevanceScore}%` }} />
                    </div>
                  </div>
                </div>

                {/* Candidate detailed content breakdown - tabs look (Career History, Education, Skills, Availability) */}
                <div className="space-y-4 max-h-75 overflow-y-auto pr-1">
                  
                  {/* Career timeline */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-white border-b border-white/5 pb-1.5 flex items-center space-x-1.5">
                      <Briefcase className="w-4 h-4 text-indigo-400" />
                      <span>Career History & Longevity</span>
                    </h4>
                    <div className="space-y-3">
                      {selectedCandidateResult.candidate.career_history.map((job, idx) => (
                        <div key={idx} className="border-l-2 border-indigo-600 pl-3.5 space-y-1 text-left">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold text-white">{job.title}</span>
                            <span className="font-mono text-gray-400 text-[10px]">{job.start_date} - {job.end_date || "Present"} ({job.duration_months} mo)</span>
                          </div>
                          <p className="text-[11px] font-semibold text-gray-300">Company: {job.company} ({job.company_size}) • {job.industry}</p>
                          <p className="text-xs text-gray-400 leading-relaxed font-sans">{job.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Skills overview block */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-white border-b border-white/5 pb-1.5 flex items-center space-x-1.5">
                      <Award className="w-4 h-4 text-indigo-400" />
                      <span>Skills & Levels</span>
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedCandidateResult.candidate.skills.map((skill, idx) => {
                        let profColor = "bg-white/5 text-gray-300 border border-white/5";
                        if (skill.proficiency === "expert") profColor = "bg-indigo-500/10 text-indigo-300 border-indigo-500/20 border";
                        else if (skill.proficiency === "advanced") profColor = "bg-blue-500/10 text-blue-300 border-blue-500/20 border";
                        else if (skill.proficiency === "intermediate") profColor = "bg-white/5 text-gray-300 border border-white/5";

                        return (
                          <span key={idx} className={`text-[10px] font-semibold px-2.5 py-1 rounded-md ${profColor}`}>
                            {skill.name} <span className="font-mono text-[9px] opacity-75">({skill.proficiency})</span>
                          </span>
                        );
                      })}
                    </div>
                  </div>

                  {/* Education details */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-white border-b border-white/5 pb-1.5 flex items-center space-x-1.5">
                      <GraduationCap className="w-4 h-4 text-indigo-400" />
                      <span>Education & Institute Premium Tier</span>
                    </h4>
                    {selectedCandidateResult.candidate.education.map((edu, idx) => (
                      <div key={idx} className="flex items-center justify-between text-xs text-left">
                        <div>
                          <span className="font-bold text-white">{edu.degree} in {edu.field_of_study}</span>
                          <p className="text-[11px] text-gray-400">{edu.institution} • Grade: {edu.grade}</p>
                        </div>
                        <span className={`text-[10px] font-mono tracking-wider font-bold px-2 py-0.5 rounded-full border ${
                          edu.tier === "tier_1" ? "bg-amber-500/10 text-amber-300 border-amber-500/25" : "bg-white/5 text-gray-405 border-white/5"
                        }`}>
                          {edu.tier.replace("_", " ").toUpperCase()}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Behavioral portal metrics */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-white border-b border-white/5 pb-1.5 flex items-center space-x-1.5">
                      <TrendingUp className="w-4 h-4 text-indigo-400" />
                      <span>Interactive Redrob Signals</span>
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-2 border border-white/5 bg-[#0F0F12] rounded-lg text-left">
                        <span className="text-gray-500 text-[10px] font-mono block">Notice Constraint</span>
                        <span className="font-semibold text-white">{selectedCandidateResult.candidate.redrob_signals.notice_period_days} Days</span>
                      </div>
                      <div className="p-2 border border-white/5 bg-[#0F0F12] rounded-lg text-left">
                        <span className="text-gray-500 text-[10px] font-mono block">Expected salary</span>
                        <span className="font-semibold text-white">{selectedCandidateResult.candidate.redrob_signals.expected_salary_range_inr_lpa.min} - {selectedCandidateResult.candidate.redrob_signals.expected_salary_range_inr_lpa.max} LPA</span>
                      </div>
                      <div className="p-2 border border-white/5 bg-[#0F0F12] rounded-lg text-left">
                        <span className="text-gray-500 text-[10px] font-mono block">Preferred mode</span>
                        <span className="font-semibold text-white capitalize">{selectedCandidateResult.candidate.redrob_signals.preferred_work_mode}</span>
                      </div>
                      <div className="p-2 border border-white/5 bg-[#0F0F12] rounded-lg text-left">
                        <span className="text-gray-500 text-[10px] font-mono block">Connection Count</span>
                        <span className="font-semibold text-white">{selectedCandidateResult.candidate.redrob_signals.connection_count} LinkedIn</span>
                      </div>
                      <div className="p-2 border border-white/5 bg-[#0F0F12] rounded-lg text-left">
                        <span className="text-gray-500 text-[10px] font-mono block">Recruiter response</span>
                        <span className="font-semibold text-white">{Math.round(selectedCandidateResult.candidate.redrob_signals.recruiter_response_rate * 100)}%</span>
                      </div>
                      <div className="p-2 border border-white/5 bg-[#0F0F12] rounded-lg text-left">
                        <span className="text-gray-500 text-[10px] font-mono block">Avg Response Time</span>
                        <span className="font-semibold text-white">{selectedCandidateResult.candidate.redrob_signals.avg_response_time_hours} Hours</span>
                      </div>
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </section>
      </main>

      {/* Humble professional design footer */}
      <footer className="bg-[#08080A]/80 border-t border-white/5 py-6 mt-12 text-xs text-gray-400 transition-all duration-200 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fadeIn">
          <p className="text-gray-500 font-sans">
            &copy; {new Date().getFullYear()} TalentMatch AI Sourcing System • Server-Side Gemini Evaluation Engine.
          </p>
          <div className="flex space-x-4 text-[11px] font-semibold text-gray-400 font-sans">
            <span className="hover:text-indigo-400 cursor-pointer">Corporate Matcher</span>
            <span>•</span>
            <span className="hover:text-indigo-400 cursor-pointer">Continuous Precision Shortlists</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
