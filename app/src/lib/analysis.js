
// Skill Categories and Keywords
const SKILL_CATEGORIES = {
    coreCS: ["DSA", "Data Structures", "Algorithms", "OOP", "Object Oriented", "DBMS", "Database Management", "OS", "Operating Systems", "Computer Networks", "System Design", "Distributed Systems"],
    languages: ["Java", "Python", "JavaScript", "TypeScript", "C++", "C#", "Go", "Golang", "Rust", "Swift", "Kotlin", "PHP", "Ruby"],
    web: ["React", "React.js", "Next.js", "Node.js", "Express", "Vue", "Angular", "HTML", "CSS", "Tailwind", "REST", "GraphQL", "Redux"],
    data: ["SQL", "MongoDB", "PostgreSQL", "MySQL", "Redis", "NoSQL", "Firebase", "Pandas", "NumPy", "Spark", "Hadoop"],
    cloud: ["AWS", "Azure", "GCP", "Docker", "Kubernetes", "K8s", "CI/CD", "Jenkins", "Linux", "Git", "GitHub", "Terraform"],
    testing: ["Selenium", "Cypress", "Playwright", "Jest", "Mocha", "JUnit", "PyTest", "TDD"]
};

// Known Enterprise Companies (Heuristic)
const ENTERPRISE_COMPANIES = [
    "Google", "Amazon", "Microsoft", "Meta", "Facebook", "Apple", "Netflix",
    "Uber", "Lyft", "Airbnb", "Salesforce", "Adobe", "Oracle", "IBM", "Intel",
    "Cisco", "TCS", "Infosys", "Wipro", "Accenture", "Cognizant", "Capgemini",
    "Deloitte", "Goldman Sachs", "JPMorgan", "Morgan Stanley", "Walmart", "Target"
];

// Helper to escape regex special characters
const escapeRegExp = (string) => string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export function analyzeJD(text, company = "", role = "") {
    const jdText = text || "";

    // Initialize strict schema for extracted skills
    const detectedSkills = {
        coreCS: [],
        languages: [],
        web: [],
        data: [],
        cloud: [],
        testing: [],
        other: []
    };

    const allDetectedTags = [];

    // 1. Skill Extraction
    let hasSkills = false;
    Object.entries(SKILL_CATEGORIES).forEach(([category, keywords]) => {
        const found = keywords.filter(keyword => {
            // Case-insensitive whole word match (or close enough for tech terms)
            const escaped = escapeRegExp(keyword);
            if (['C++', 'C#', '.net'].includes(keyword.toLowerCase())) {
                return jdText.toLowerCase().includes(keyword.toLowerCase());
            }
            const regex = new RegExp(`\\b${escaped}\\b`, 'i');
            return regex.test(jdText);
        });

        if (found.length > 0) {
            detectedSkills[category] = found;
            allDetectedTags.push(...found);
            hasSkills = true;
        }
    });

    // Default if no skills found
    if (!hasSkills) {
        detectedSkills.other = ["Problem Solving", "Communication", "Basic Coding", "Projects"];
        allDetectedTags.push(...detectedSkills.other);
    }

    // 1b. Analyze Company
    const companyIntel = analyzeCompany(company);

    // 2. Readiness Score Calculation (Base Score)
    let score = 35; // Base score
    const categoryCount = Object.keys(detectedSkills).filter(k => detectedSkills[k].length > 0).length;
    score += Math.min(categoryCount * 5, 30);
    if (company && company.trim().length > 1) score += 10;
    if (role && role.trim().length > 1) score += 10;
    if (jdText.length > 800) score += 10;
    score = Math.min(score, 100);

    // 3. Generate Content
    const roundMap = generateRoundMap(detectedSkills, companyIntel.type, role);
    const plan7Days = generatePlan(detectedSkills, companyIntel.type); // Renamed to conform schema
    const questions = generateQuestions(allDetectedTags);
    const checklist = generateChecklist(detectedSkills); // Legacy support

    // Return strictly typed schema
    const now = new Date().toISOString();
    return {
        id: Date.now().toString(),
        createdAt: now,
        updatedAt: now,
        company: company || "",
        role: role || "",
        jdText,
        extractedSkills: detectedSkills,
        baseScore: score,       // Stable base logic
        finalScore: score,      // Initially equals base
        skillConfidenceMap: {}, // Empty start

        // Generated Content
        roundMap,
        checklist,
        plan7Days,
        questions,
        companyIntel
    };
}

function analyzeCompany(companyName) {
    if (!companyName) return { type: "Startup", industry: "Technology", size: "Unknown", focus: "General Problem Solving" };

    const name = companyName.trim();
    const isEnterprise = ENTERPRISE_COMPANIES.some(c => name.toLowerCase().includes(c.toLowerCase()));

    if (isEnterprise) {
        return {
            type: "Enterprise",
            industry: "Technology / Services",
            size: "Enterprise (2000+)",
            focus: "Structured process focusing on DSA, Core CS fundamentals, and System Design scalability."
        };
    } else {
        return {
            type: "Startup",
            industry: "Internet / Product",
            size: "Startup / Mid-size (<1000)",
            focus: "Practical problem solving, speed of delivery, and depth in specific tech stack (e.g. MERN)."
        };
    }
}

function generateRoundMap(skills, companyType, role) {
    const has = (cat) => skills[cat] && skills[cat].length > 0;
    const isDevRole = role.toLowerCase().includes("engineer") || role.toLowerCase().includes("developer");

    const rounds = [];

    // Round 1
    if (companyType === "Enterprise") {
        rounds.push({
            name: "Round 1: Online Assessment",
            description: "Aptitude + DSA (2-3 coding problems on Arrays/Strings).",
            whyItMatters: "Filters candidates based on raw problem-solving speed and accuracy."
        });
    } else {
        rounds.push({
            name: "Round 1: Practical / Machine Coding",
            description: "Build a small feature (e.g. To-Do list, API endpoint) or take-home assignment.",
            whyItMatters: "Tests your ability to write clean, working code in a realistic setup."
        });
    }

    // Round 2
    if (has("coreCS") || companyType === "Enterprise") {
        rounds.push({
            name: "Round 2: Technical (DSA & Core)",
            description: "Live coding on Data Structures (Trees, Graphs) + Core CS (OS/DBMS basics).",
            whyItMatters: "Validates strong computer science fundamentals required for scale."
        });
    } else {
        rounds.push({
            name: "Round 2: Technical Deep Dive",
            description: "Deep discussion on your projects, stack choices, and specific framework internals.",
            whyItMatters: "Checks depth of knowledge in the tools you claim to know."
        });
    }

    // Round 3
    if (companyType === "Enterprise") {
        rounds.push({
            name: "Round 3: System Design / Managerial",
            description: "High Level Design (HLD) of systems like URL Shortener + Behavioral questions.",
            whyItMatters: "Assesses architectural thinking and fit within a large team structure."
        });
    } else {
        rounds.push({
            name: "Round 3: System Design & Culture",
            description: "Discussing architecture of previously built apps + Culture fit.",
            whyItMatters: "Ensures you can build scalable features and fit the startup's fast pace."
        });
    }

    // Round 4 (General)
    rounds.push({
        name: "Round 4: HR & Negotiation",
        description: "Salary discussion, joining date, and soft skills check.",
        whyItMatters: "Final sanity check on your communication and commitment."
    });

    return rounds;
}

function generateChecklist(skills) {
    return {
        "Round 1": ["Prepare Resume", "Revise Basics"],
        "Round 2": ["Practice DSA", "Revise Core CS"],
        "Round 3": ["Project Review", "System Design"],
        "Round 4": ["HR Prep"]
    };
}

function generatePlan(skills, companyType) {
    const has = (cat) => skills[cat] && skills[cat].length > 0;

    const plan = [
        { day: "Day 1-2: Foundations", tasks: ["Resume polish", "Basic Aptitude"] },
        { day: "Day 3-4: Tech Focus", tasks: [] },
        { day: "Day 5: Project", tasks: ["Review resume projects"] },
        { day: "Day 6: Mocks", tasks: ["Mock Interview"] },
        { day: "Day 7: Final", tasks: ["Company Research", "Rest"] }
    ];

    if (companyType === "Enterprise") {
        plan[0].tasks.push("Focus on Time/Space Complexity drills");
        plan[1].tasks.push("Solve LeetCode Top 100 Liked Questions");
        plan[1].tasks.push("Revise OS/DBMS Theory strictly");
    } else {
        plan[0].tasks.push("Review language-specific best practices");
        plan[1].tasks.push("Build/Refactor a small module in your stack");
        plan[1].tasks.push("Prepare answers for 'Why this tech stack?'");
    }

    // Add specific skill tasks
    if (has("web")) plan[2].tasks.push("Prepare System Design for Web Apps (API, DB schema)");
    if (has("data")) plan[2].tasks.push("Practice complex SQL queries");

    return plan;
}

function generateQuestions(tags) {
    const questions = [];
    const qMap = {
        "react": "Explain Reconcilliation and Virtual DOM.",
        "node": "How does Node.js handle concurrency?",
        "sql": "Explain Indexing and ACID properties.",
        "java": "Explain Memory Management and Garbage Collection in Java.",
        "python": "What are generators and decorators?",
        "dsa": "Explain approach to find cycle in a detailed graph.",
        "system design": "How would you design a rate limiter?"
    };

    tags.forEach(t => {
        Object.keys(qMap).forEach(k => {
            if (t.toLowerCase().includes(k)) {
                if (!questions.includes(qMap[k])) questions.push(qMap[k]);
            }
        });
    });

    // Generics
    while (questions.length < 10) {
        questions.push("Tell me about a time you faced a technical challenge.");
    }
    return questions.slice(0, 10);
}
