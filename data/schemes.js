// Education levels order for comparison
const EDUCATION_ORDER = ['none', 'primary', 'middle', 'secondary', 'higher_secondary', 'graduate', 'post_graduate'];

const schemes = [

  // ─── EDUCATION ──────────────────────────────────────────────────
  {
    id: 1,
    name: "Post Matric Scholarship for SC Students",
    category: "Education",
    shortDesc: "Financial assistance for SC students studying at post-matriculation level",
    benefit: "Up to ₹7,000/year for hostel, ₹3,500 for day scholar",
    eligibility: {
      gender: "any", minAge: null, maxAge: null,
      maxIncome: 250000, occupation: ["student"],
      category: ["sc"], minEducation: "secondary", maxEducation: null
    },
    portal: "https://scholarships.gov.in",
    ministry: "Ministry of Social Justice & Empowerment",
    tags: ["Scholarship", "Central Scheme"]
  },
  {
    id: 2,
    name: "Pre-Matric Scholarship for SC/ST Students",
    category: "Education",
    shortDesc: "Scholarship support for SC/ST students from class 9–10 to prevent dropouts",
    benefit: "₹150–₹350/month as day scholar; ₹750/month hostel allowance",
    eligibility: {
      gender: "any", minAge: 9, maxAge: 18,
      maxIncome: 200000, occupation: ["student"],
      category: ["sc", "st"], minEducation: "middle", maxEducation: "secondary"
    },
    portal: "https://scholarships.gov.in",
    ministry: "Ministry of Social Justice & Empowerment",
    tags: ["Scholarship", "Central Scheme"]
  },
  {
    id: 3,
    name: "National Means-cum-Merit Scholarship (NMMS)",
    category: "Education",
    shortDesc: "Merit-based scholarship to prevent dropout of meritorious students at class 8",
    benefit: "₹12,000/year (₹1,000/month)",
    eligibility: {
      gender: "any", minAge: 13, maxAge: 18,
      maxIncome: 150000, occupation: ["student"],
      category: "any", minEducation: "middle", maxEducation: "secondary"
    },
    portal: "https://scholarships.gov.in",
    ministry: "Ministry of Education",
    tags: ["Merit Scholarship", "Central Scheme"]
  },
  {
    id: 4,
    name: "Beti Bachao Beti Padhao",
    category: "Education",
    shortDesc: "Empowerment scheme to promote education and welfare of the girl child",
    benefit: "Awareness campaigns, education grants & protection services",
    eligibility: {
      gender: "female", minAge: 0, maxAge: 21,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://wcd.nic.in/bbbp-schemes",
    ministry: "Ministry of Women & Child Development",
    tags: ["Girl Child", "Central Scheme"]
  },
  {
    id: 5,
    name: "Sukanya Samriddhi Yojana",
    category: "Education",
    shortDesc: "Small savings scheme for parents of the girl child for education & marriage",
    benefit: "Interest rate ~8.2% p.a., tax-free maturity; invest ₹250–₹1.5L/year",
    eligibility: {
      gender: "female", minAge: 0, maxAge: 10,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://www.indiapost.gov.in",
    ministry: "Ministry of Finance",
    tags: ["Savings", "Girl Child"]
  },
  {
    id: 6,
    name: "Dr. Ambedkar Post-Matric Scholarship (EBC)",
    category: "Education",
    shortDesc: "Scholarship for economically backward class students in post-matriculation",
    benefit: "₹2,000–₹7,000/year based on course level",
    eligibility: {
      gender: "any", minAge: null, maxAge: null,
      maxIncome: 100000, occupation: ["student"],
      category: ["general", "obc"], minEducation: "secondary", maxEducation: null
    },
    portal: "https://scholarships.gov.in",
    ministry: "Ministry of Social Justice & Empowerment",
    tags: ["Scholarship", "EBC"]
  },
  {
    id: 7,
    name: "Vidya Lakshmi Education Loan Portal",
    category: "Education",
    shortDesc: "Single-window access to education loans from multiple banks for higher studies",
    benefit: "Loans from ₹50,000 up to ₹50 lakhs for domestic/foreign education",
    eligibility: {
      gender: "any", minAge: 17, maxAge: 35,
      maxIncome: null, occupation: ["student"],
      category: "any", minEducation: "higher_secondary", maxEducation: null
    },
    portal: "https://www.vidyalakshmi.co.in",
    ministry: "Ministry of Education",
    tags: ["Education Loan", "Higher Education"]
  },

  // ─── AGRICULTURE ────────────────────────────────────────────────
  {
    id: 8,
    name: "PM Kisan Samman Nidhi (PM-KISAN)",
    category: "Agriculture",
    shortDesc: "Direct income support of ₹6,000/year to small and marginal farmer families",
    benefit: "₹6,000/year paid as ₹2,000 every 4 months directly to bank account",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: 200000, occupation: ["farmer"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmkisan.gov.in",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    tags: ["Income Support", "Direct Benefit Transfer"]
  },
  {
    id: 9,
    name: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    category: "Agriculture",
    shortDesc: "Crop insurance against natural calamities, pests & diseases at minimal premium",
    benefit: "Full crop loss compensation; premium only 1.5–2% for farmers",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: null, occupation: ["farmer"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmfby.gov.in",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    tags: ["Crop Insurance", "Risk Coverage"]
  },
  {
    id: 10,
    name: "Kisan Credit Card (KCC)",
    category: "Agriculture",
    shortDesc: "Short-term credit facility for farmers for crop and allied activity needs",
    benefit: "Credit up to ₹3 lakhs at 4% interest (2% subvention); flexible repayment",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: null, occupation: ["farmer"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://www.nabard.org",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    tags: ["Credit", "Interest Subsidy"]
  },
  {
    id: 11,
    name: "PM Krishi Sinchayee Yojana (PMKSY)",
    category: "Agriculture",
    shortDesc: "Expand irrigation coverage and improve water-use efficiency for every farm",
    benefit: "Subsidy on drip/sprinkler irrigation equipment; canal connectivity",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: null, occupation: ["farmer"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmksy.gov.in",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    tags: ["Irrigation", "Infrastructure Subsidy"]
  },
  {
    id: 12,
    name: "PM Kisan Maandhan (PM-KMY)",
    category: "Agriculture",
    shortDesc: "Voluntary pension scheme for small and marginal farmers aged 18–40",
    benefit: "₹3,000/month pension after age 60; government matches your contribution",
    eligibility: {
      gender: "any", minAge: 18, maxAge: 40,
      maxIncome: 200000, occupation: ["farmer"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://maandhan.in",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    tags: ["Pension", "Social Security"]
  },
  {
    id: 13,
    name: "eNAM – National Agriculture Market",
    category: "Agriculture",
    shortDesc: "Online trading platform for farmers to sell produce directly at best prices",
    benefit: "Better price discovery; no middlemen; real-time market access",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: null, occupation: ["farmer"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://enam.gov.in",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    tags: ["Market Access", "Digital"]
  },

  // ─── HEALTH ─────────────────────────────────────────────────────
  {
    id: 14,
    name: "Ayushman Bharat – PM Jan Arogya Yojana (PM-JAY)",
    category: "Health",
    shortDesc: "Health insurance of ₹5 lakhs/year per family for hospitalization expenses",
    benefit: "₹5,00,000/year health cover per family; cashless treatment at empanelled hospitals",
    eligibility: {
      gender: "any", minAge: null, maxAge: null,
      maxIncome: 300000, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmjay.gov.in",
    ministry: "Ministry of Health & Family Welfare",
    tags: ["Health Insurance", "Hospitalization"]
  },
  {
    id: 15,
    name: "Janani Suraksha Yojana (JSY)",
    category: "Health",
    shortDesc: "Cash assistance for institutional delivery to reduce maternal and infant mortality",
    benefit: "₹1,400 (rural) / ₹1,000 (urban) cash on institutional delivery",
    eligibility: {
      gender: "female", minAge: 19, maxAge: 45,
      maxIncome: 200000, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://nhm.gov.in/index1.php?lang=1&level=3&sublinkid=841&lid=309",
    ministry: "Ministry of Health & Family Welfare",
    tags: ["Maternal Health", "Cash Benefit"]
  },
  {
    id: 16,
    name: "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
    category: "Health",
    shortDesc: "Maternity benefit of ₹5,000 for first live birth to compensate wage loss",
    benefit: "₹5,000 in three installments for first child; ₹6,000 for second child if girl",
    eligibility: {
      gender: "female", minAge: 19, maxAge: 45,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmmvy.wcd.gov.in",
    ministry: "Ministry of Women & Child Development",
    tags: ["Maternity Benefit", "Women Health"]
  },
  {
    id: 17,
    name: "Anemia Mukt Bharat",
    category: "Health",
    shortDesc: "Free iron-folic acid supplementation and deworming for women and girls",
    benefit: "Free iron supplements, health screening, and nutrition counselling",
    eligibility: {
      gender: "female", minAge: 15, maxAge: 49,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://anemiamuktbharat.info",
    ministry: "Ministry of Health & Family Welfare",
    tags: ["Nutrition", "Women Health"]
  },
  {
    id: 18,
    name: "National Mental Health Programme (NMHP)",
    category: "Health",
    shortDesc: "Free mental health services including counselling, medication and rehabilitation",
    benefit: "Free psychiatric consultation, medicines, and community support services",
    eligibility: {
      gender: "any", minAge: null, maxAge: null,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://nhm.gov.in",
    ministry: "Ministry of Health & Family Welfare",
    tags: ["Mental Health", "Free Healthcare"]
  },
  {
    id: 19,
    name: "Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA)",
    category: "Health",
    shortDesc: "Free antenatal care checkup on the 9th of every month for pregnant women",
    benefit: "Free medical checkup, blood tests, USG, and iron tablets every month",
    eligibility: {
      gender: "female", minAge: 18, maxAge: 45,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmsma.nhp.gov.in",
    ministry: "Ministry of Health & Family Welfare",
    tags: ["Antenatal Care", "Free Healthcare"]
  },

  // ─── HOUSING ────────────────────────────────────────────────────
  {
    id: 20,
    name: "PM Awas Yojana – Gramin (PMAY-G)",
    category: "Housing",
    shortDesc: "Financial assistance for BPL rural households to construct a pucca house",
    benefit: "₹1.20 lakh (plains) / ₹1.30 lakh (hills/NE) for house construction",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: 300000, occupation: ["farmer", "daily_wage", "unemployed", "artisan"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmayg.nic.in",
    ministry: "Ministry of Rural Development",
    tags: ["Housing", "Rural", "Construction Grant"]
  },
  {
    id: 21,
    name: "PM Awas Yojana – Urban (PMAY-U)",
    category: "Housing",
    shortDesc: "Interest subsidy on home loans for EWS/LIG/MIG categories in urban areas",
    benefit: "Interest subsidy up to ₹2.67 lakh on home loan under CLSS",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: 600000, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmaymis.gov.in",
    ministry: "Ministry of Housing & Urban Affairs",
    tags: ["Housing Loan", "Urban", "Interest Subsidy"]
  },
  {
    id: 22,
    name: "Deen Dayal Antyodaya Yojana – NULM",
    category: "Housing",
    shortDesc: "Skill training and self-employment support for urban poor households",
    benefit: "Free skill training, credit linkage, shelters for homeless in cities",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: 200000, occupation: ["unemployed", "daily_wage"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://nulm.gov.in",
    ministry: "Ministry of Housing & Urban Affairs",
    tags: ["Urban Poor", "Skill Training"]
  },

  // ─── FINANCE ────────────────────────────────────────────────────
  {
    id: 23,
    name: "PM Jan Dhan Yojana (PMJDY)",
    category: "Finance",
    shortDesc: "Zero-balance bank account with RuPay debit card and ₹2L accident insurance",
    benefit: "Free bank account, ₹10,000 overdraft, ₹2L accident insurance, RuPay card",
    eligibility: {
      gender: "any", minAge: 10, maxAge: null,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://pmjdy.gov.in",
    ministry: "Ministry of Finance",
    tags: ["Banking", "Financial Inclusion"]
  },
  {
    id: 24,
    name: "PM Mudra Yojana (PMMY)",
    category: "Finance",
    shortDesc: "Collateral-free business loans up to ₹10 lakh for non-corporate small enterprises",
    benefit: "Shishu: up to ₹50K | Kishore: ₹50K–5L | Tarun: ₹5L–10L at low interest",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: 1000000, occupation: ["self_employed", "artisan", "daily_wage", "farmer"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://mudra.org.in",
    ministry: "Ministry of Finance",
    tags: ["Business Loan", "Self Employment"]
  },
  {
    id: 25,
    name: "Stand-Up India Scheme",
    category: "Finance",
    shortDesc: "Bank loan from ₹10L–₹1Cr for SC/ST and women entrepreneurs",
    benefit: "Loan ₹10 lakh to ₹1 crore for greenfield enterprise; 7-year repayment",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: null, occupation: ["self_employed", "unemployed"],
      category: ["sc", "st", "any_female"],
      minEducation: null, maxEducation: null
    },
    portal: "https://www.standupmitra.in",
    ministry: "Ministry of Finance",
    tags: ["Entrepreneurship", "Bank Loan"]
  },
  {
    id: 26,
    name: "National Social Assistance Programme (NSAP)",
    category: "Finance",
    shortDesc: "Monthly pension for BPL elderly, widows, and persons with disabilities",
    benefit: "₹200–₹500/month pension; ₹20,000 lump sum on death of bread earner",
    eligibility: {
      gender: "any", minAge: 60, maxAge: null,
      maxIncome: 100000, occupation: ["unemployed", "daily_wage", "farmer", "any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://nsap.nic.in",
    ministry: "Ministry of Rural Development",
    tags: ["Pension", "BPL", "Social Security"]
  },
  {
    id: 27,
    name: "MGNREGS – Mahatma Gandhi NREGS",
    category: "Finance",
    shortDesc: "Guaranteed 100 days of wage employment per year to rural households",
    benefit: "100 days work/year at ₹236–₹357/day (state-specific wages)",
    eligibility: {
      gender: "any", minAge: 18, maxAge: null,
      maxIncome: 200000, occupation: ["daily_wage", "unemployed", "farmer"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://nrega.nic.in",
    ministry: "Ministry of Rural Development",
    tags: ["Employment", "Wages", "Rural"]
  },
  {
    id: 28,
    name: "PM Jeevan Jyoti Bima Yojana (PMJJBY)",
    category: "Finance",
    shortDesc: "Low-cost term life insurance of ₹2 lakh at just ₹436/year",
    benefit: "₹2 lakh death benefit; premium only ₹436/year auto-debited",
    eligibility: {
      gender: "any", minAge: 18, maxAge: 50,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://jansuraksha.gov.in",
    ministry: "Ministry of Finance",
    tags: ["Life Insurance", "Low Premium"]
  },
  {
    id: 29,
    name: "PM Suraksha Bima Yojana (PMSBY)",
    category: "Finance",
    shortDesc: "Accidental death & disability insurance of ₹2 lakh at just ₹20/year",
    benefit: "₹2L accidental death/full disability | ₹1L partial disability; ₹20/year",
    eligibility: {
      gender: "any", minAge: 18, maxAge: 70,
      maxIncome: null, occupation: ["any"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://jansuraksha.gov.in",
    ministry: "Ministry of Finance",
    tags: ["Accident Insurance", "Low Premium"]
  },
  {
    id: 30,
    name: "Atal Pension Yojana (APY)",
    category: "Finance",
    shortDesc: "Pension scheme for workers in unorganized sector with government co-contribution",
    benefit: "Guaranteed pension ₹1,000–₹5,000/month from age 60; Govt. co-contributes",
    eligibility: {
      gender: "any", minAge: 18, maxAge: 40,
      maxIncome: 500000, occupation: ["daily_wage", "self_employed", "farmer", "artisan"],
      category: "any", minEducation: null, maxEducation: null
    },
    portal: "https://npscra.nsdl.co.in",
    ministry: "Ministry of Finance",
    tags: ["Pension", "Unorganized Sector"]
  }
];

// ─── ELIGIBILITY CHECK FUNCTION ─────────────────────────────────
const EDUCATION_ORDER_MAP = {
  none: 0, primary: 1, middle: 2, secondary: 3,
  higher_secondary: 4, graduate: 5, post_graduate: 6
};

function checkEligibility(scheme, user) {
  const e = scheme.eligibility;
  const { gender, age, income, occupation, category, education } = user;

  // Gender check
  if (e.gender !== 'any' && e.gender !== gender) return false;

  // Age check
  if (e.minAge !== null && age < e.minAge) return false;
  if (e.maxAge !== null && age > e.maxAge) return false;

  // Income check
  if (e.maxIncome !== null && income > e.maxIncome) return false;
  if (e.minIncome != null && income < e.minIncome) return false;

  // Occupation check
  if (e.occupation && !e.occupation.includes('any')) {
    if (!e.occupation.includes(occupation)) return false;
  }

  // Category check – special handling for Stand-Up India (female override)
  if (e.category && e.category !== 'any') {
    if (Array.isArray(e.category)) {
      const hasFemaleOverride = e.category.includes('any_female');
      if (hasFemaleOverride) {
        // Allow if female OR if category matches sc/st
        const categoriesWithoutOverride = e.category.filter(c => c !== 'any_female');
        if (gender !== 'female' && !categoriesWithoutOverride.includes(category)) return false;
      } else {
        if (!e.category.includes(category)) return false;
      }
    }
  }

  // Education check
  const userEduLevel = EDUCATION_ORDER_MAP[education] ?? 0;
  if (e.minEducation) {
    if (userEduLevel < (EDUCATION_ORDER_MAP[e.minEducation] ?? 0)) return false;
  }
  if (e.maxEducation) {
    if (userEduLevel > (EDUCATION_ORDER_MAP[e.maxEducation] ?? 99)) return false;
  }

  return true;
}

module.exports = { schemes, checkEligibility };
