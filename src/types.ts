export interface Profile {
  anonymized_name: string;
  headline: string;
  summary: string;
  location: string;
  country: string;
  years_of_experience: number;
  current_title: string;
  current_company: string;
  current_company_size: string;
  current_industry: string;
}

export interface CareerHistory {
  company: string;
  title: string;
  start_date: string;
  end_date: string | null;
  duration_months: number;
  is_current: boolean;
  industry: string;
  company_size: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  field_of_study: string;
  start_year: number;
  end_year: number;
  grade: string;
  tier: "tier_1" | "tier_2" | "tier_3" | "tier_4";
}

export interface Skill {
  name: string;
  proficiency: "beginner" | "intermediate" | "advanced" | "expert";
  endorsements: number;
  duration_months: number;
}

export interface Certification {
  name: string;
  issuer: string;
  year: number;
}

export interface Language {
  language: string;
  proficiency: string;
}

export interface ExpectedSalaryRangeINR {
  min: number;
  max: number;
}

export interface RedrobSignals {
  profile_completeness_score: number;
  signup_date: string;
  last_active_date: string;
  open_to_work_flag: boolean;
  profile_views_received_30d: number;
  applications_submitted_30d: number;
  recruiter_response_rate: number;
  avg_response_time_hours: number;
  skill_assessment_scores: Record<string, number>;
  connection_count: number;
  endorsements_received: number;
  notice_period_days: number;
  expected_salary_range_inr_lpa: ExpectedSalaryRangeINR;
  preferred_work_mode: "remote" | "hybrid" | "onsite" | "flexible";
  willing_to_relocate: boolean;
  github_activity_score: number;
  search_appearance_30d: number;
  saved_by_recruiters_30d: number;
  interview_completion_rate: number;
  offer_acceptance_rate: number;
  verified_email: boolean;
  verified_phone: boolean;
  linkedin_connected: boolean;
}

export interface Candidate {
  candidate_id: string;
  profile: Profile;
  career_history: CareerHistory[];
  education: Education[];
  skills: Skill[];
  certifications: Certification[];
  languages: Language[];
  redrob_signals: RedrobSignals;
}

export interface ScoreBreakdown {
  experienceScore: number;     // Experience duration, current title relevance, and background matches
  skillsScore: number;         // Core and secondary skills presence, proficiency levels
  educationScore: number;      // School tire weighting, field of study relevance
  activitySignalsScore: number; // Last active, completeness, connections, github activity, profile views
  engagementSignalsScore: number; // Notice period, expected salary, willing to relocate, signup timing, work mode fit
  semanticRelevanceScore: number; // LLM semantic matchmaking score on career description & summary
}

export interface RankedResult {
  candidate: Candidate;
  rank: number;
  matchScore: number;          // Harmonized total score out of 100
  scoreBreakdown: ScoreBreakdown;
  aiExplanation: string;       // Dynamic explanation of why they are or aren't a strong fit
  status: "match" | "neutral" | "unfit";
}

export interface PresetRole {
  id: string;
  roleTitle: string;
  department: string;
  description: string;
  mandatorySkills: string[];
  secondarySkills: string[];
  preferredEducationTier: string[];
}
