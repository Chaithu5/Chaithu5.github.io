// All site content lives here and is public.
export const site = {
  name: "Chaithu",
  fullName: "Chaitanya ANV",
  role: "Security Engineer",
  summary:
    "I secure applications, cloud platforms and AI systems from design review to production runtime, with exploitability-first triage, automation-driven remediation and security programs built to scale with the product.",

  links: {
    github: "https://github.com/Chaithu5",
    linkedin: "https://www.linkedin.com/in/chaitanya-anv/",
    instagram: "https://www.instagram.com/chaithu_anv/",
    // Opens a new Gmail draft addressed to me
    email: "https://mail.google.com/mail/?view=cm&fs=1&to=a.n.v.chaithu5@gmail.com",
    // Put the PDF at public/resume.pdf, then set this to "/resume.pdf"
    resume: "" as string,
  },

  education: [
    {
      school: "Georgia Institute of Technology",
      program: "M.S. Cybersecurity (OMSCY)",
      period: "2025 to 2027",
    },
    {
      school: "SRM University",
      program: "B.Tech Computer Science and Engineering",
      period: "2019 to 2023",
    },
  ],

  philosophy: [
    {
      title: "Threat-Informed Defense",
      short: "Threat Intel",
      body: "Start from how attackers really operate. MITRE ATT&CK and threat intelligence shape what gets tested, monitored and hardened.",
    },
    {
      title: "Risk-Based Prioritization",
      short: "Risk",
      body: "Severity is only the starting point. Exploitability, exposure, active exploitation and business impact decide what gets fixed first.",
    },
    {
      title: "Secure by Design",
      short: "Design",
      body: "Threat modeling, secure defaults and OWASP-aligned reviews catch weaknesses early, while they are still cheap to fix.",
    },
    {
      title: "Zero Trust and Least Privilege",
      short: "Zero Trust",
      body: "Verify every request, grant only the access that is needed, and design as though any single credential could be compromised.",
    },
    {
      title: "Defense in Depth",
      short: "Depth",
      body: "Layer controls across code, pipeline, cloud, identity and runtime, so one gap never becomes a breach.",
    },
    {
      title: "Detect, Respond, Improve",
      short: "Respond",
      body: "Automate the repeatable, keep people on judgment calls, and turn every finding and incident into a stronger, measurable control.",
    },
  ],

  metrics: [
    { value: 350, label: "Pull Requests Shipped", sub: "Security fixes, hardening and automation delivered into codebases" },
    { value: 8000, label: "Issues Resolved", sub: "Vulnerabilities and security findings triaged and driven to closure" },
    { value: 3, label: "Years Building", sub: "Across application, cloud and AI security engineering" },
  ],

  highlights: [
    {
      id: "waf",
      title: "Enterprise WAF Program",
      problem: "Public-facing applications needed protection from web attacks and bots without disrupting real users or release speed.",
      action: "Rolled out web application firewall coverage across multiple applications, tuned rules in stages, and added alerting and runbooks.",
      result: "Consistent edge protection across environments, with clear visibility and a repeatable onboarding process.",
      tags: ["WAF", "Cloud Security", "Security Architecture"],
      icon: "shield",
    },
    {
      id: "snyk",
      title: "Snyk Automation at Scale",
      problem: "A growing backlog of critical and high dependency vulnerabilities was competing with feature delivery.",
      action: "Built batched, AI-assisted remediation on a regular cadence, with human review before every merge.",
      result: "Backlog steadily burned down, and dependency fixes became a routine, predictable process.",
      tags: ["Snyk", "AI Automation", "DevSecOps"],
      icon: "zap",
    },
    {
      id: "api",
      title: "API Security Coverage Program",
      problem: "Without a reliable view of APIs, it was hard to know which ones were being security tested.",
      action: "Onboarded APIs into automated discovery and testing, wired checks into CI pipelines, and closed coverage gaps.",
      result: "APIs brought under measurable security coverage, with test results that engineering teams could trust.",
      tags: ["API Security", "CI/CD", "Coverage Metrics"],
      icon: "code",
    },
    {
      id: "threat-intel",
      title: "Threat Intelligence Pipeline",
      problem: "Threat intelligence goes stale quickly, and attribution is hard to validate.",
      action: "Built a Python and cloud pipeline that continuously checks the reachability and freshness of threat signals.",
      result: "Delivered solo, end to end, as a Georgia Tech practicum capstone.",
      tags: ["Threat Intel", "AWS", "Python", "OMSCY"],
      icon: "network",
    },
    {
      id: "testing",
      title: "DAST and VAPT Program",
      problem: "Running applications needed testing that proves real exploitability, not just long scanner reports.",
      action: "Ran dynamic scanning with Invicti (Netsparker), performed vulnerability assessment and penetration testing, validated findings and guided fixes.",
      result: "Testing grew from tool setup into a disciplined practice with verified, actionable findings.",
      tags: ["DAST", "VAPT", "Invicti"],
      icon: "bug",
    },
    {
      id: "detection",
      title: "Cloud Threat Detection Tuning",
      problem: "Noisy cloud alerts made genuine threats harder to spot.",
      action: "Fine-tuned GuardDuty and SIEM detections, automated routine triage steps and followed incidents through.",
      result: "Clearer, higher-confidence alerts and a more consistent response process.",
      tags: ["Cloud Security", "GuardDuty", "SIEM"],
      icon: "radar",
    },
  ],

  // To show a certificate, put the image in public/awards/ and set image, e.g. "/awards/individual-1.jpg"
  awards: [
    { title: "Individual Award I", kind: "individual", image: "" as string },
    { title: "Individual Award II", kind: "individual", image: "" as string },
    { title: "Team Award", kind: "team", image: "" as string },
  ],

  experience: {
    company: "MiQ Digital",
    title: "Security Engineer II",
    team: "Platform Security",
    dates: "July 2023 to Present",
    note: "First role out of college",
    bullets: [
      "Lead vulnerability management that uses exploitability and business context to prioritize fixes and drive them to closure.",
      "Embed security across the development lifecycle, from code and dependency scanning in CI pipelines to runtime protection.",
      "Harden cloud environments through posture management, secrets protection and infrastructure-as-code checks.",
      "Engineer AI-assisted automation that turns security findings into fixes, with human review built into the loop.",
      "Partner with engineering teams to bring secure design reviews and practical guidance into early development.",
    ],
    phases: [
      { label: "Cloud Security & GRC Foundations", period: "2023 Q3-Q4" },
      { label: "Vulnerability Management & DAST", period: "2024 H1" },
      { label: "Detection & Response Operations", period: "2024 H2" },
      { label: "End-to-End Application Security", period: "2025 H1-H2" },
      { label: "AI-Assisted Remediation", period: "2026 Q1" },
      { label: "Security Automation & SOAR", period: "2026 Q2-Q3" },
      { label: "AI Security Engineering", period: "2026 Q4" },
    ],
  },

  // Finished, public work only: nothing here should go stale between updates
  openSource: [
    {
      name: "AWS-Exposure-Monitor",
      url: "https://github.com/Chaithu5/AWS-Exposure-Monitor",
      summary: "Read-only monitoring for internet-exposed AWS services.",
      tags: ["Python", "boto3", "pytest", "MIT License"],
    },
    {
      name: "This portfolio",
      url: "https://github.com/Chaithu5/Chaithu5.github.io",
      summary: "The source behind this site, secret-scanned on every deploy.",
      tags: ["TypeScript", "React", "GitHub Actions", "Gitleaks"],
    },
  ],

  certifications: [
    "Certified Ethical Hacker (CEH)",
    "CompTIA Security+",
    "AWS Certified Security Specialty",
    "AWS Certified Cloud Practitioner",
    "Microsoft Azure Fundamentals",
  ],

  toolkit: [
    { domain: "Application Security", color: "text-primary-light", tools: ["Snyk", "Trivy", "SonarCloud", "Gitleaks", "Checkov"] },
    { domain: "API & Offensive Testing", color: "text-jarvis", tools: ["Akto", "Burp Suite", "OWASP ZAP", "Invicti", "Nmap", "Metasploit", "OpenVAS"] },
    { domain: "Cloud Security", color: "text-gold", tools: ["AWS Security Hub", "AWS GuardDuty", "AWS WAF", "CloudFront", "Azure", "Google Cloud"] },
    { domain: "Detection & Response", color: "text-emerald-400", tools: ["SIEM", "SOAR", "Endpoint Detection", "Threat Intelligence"] },
    { domain: "DevSecOps & Automation", color: "text-jarvis-light", tools: ["Python", "GitHub Actions", "Jenkins", "Terraform", "Git", "Grafana"] },
    { domain: "AI Security", color: "text-gold-light", tools: ["LLM Security", "AI Agents", "RAG", "AI Red Teaming"] },
    { domain: "Research Lab", color: "text-primary-light", tools: ["Kali Linux", "Linux", "Wireshark", "Ghidra", "angr", "Snort", "Nuclei", "sqlmap", "ffuf", "Amass", "Hashcat", "mitmproxy"] },
  ],

  // The toolkit retold as the path of one change; `toolkit` above stays the full list
  pipeline: {
    stages: [
      { id: "code", label: "Code", title: "Catch it before it merges", body: "Secrets, insecure code and risky dependencies are flagged while the change is still being written.", tools: ["Git", "Gitleaks", "SonarCloud", "Snyk"] },
      { id: "build", label: "Build", title: "Check what gets built", body: "The pipeline inspects images, packages and infrastructure code before anything is released.", tools: ["GitHub Actions", "Jenkins", "Terraform", "Checkov", "Trivy"] },
      { id: "test", label: "Test", title: "Attack it like an outsider", body: "The running application and its APIs are probed to find what can really be exploited.", tools: ["Burp Suite", "OWASP ZAP", "Akto", "Invicti", "Nmap", "OpenVAS", "Metasploit"] },
      { id: "cloud", label: "Cloud", title: "Guard the edge and the account", body: "Web traffic is filtered at the edge while cloud posture and suspicious activity stay in view.", tools: ["AWS WAF", "CloudFront", "AWS Security Hub", "AWS GuardDuty", "Azure", "Google Cloud"] },
      { id: "respond", label: "Respond", title: "Close the loop", body: "Signals become alerts, repeatable work is automated and every finding feeds the next control.", tools: ["SIEM", "SOAR", "Endpoint Detection", "Threat Intelligence", "Grafana", "Python"] },
    ],
    tracks: [
      { id: "ai", label: "AI Security", title: "Securing AI, and using it", body: "Exploring how language models and agents can be attacked, protected and put to work for defenders.", tools: ["LLM Security", "AI Agents", "RAG", "AI Red Teaming"] },
      { id: "lab", label: "Research Lab", title: "Where I take things apart", body: "Personal lab space for offensive practice, traffic analysis and reverse engineering.", tools: ["Kali Linux", "Linux", "Wireshark", "Ghidra", "angr", "Snort", "Nuclei", "sqlmap", "ffuf", "Amass", "Hashcat", "mitmproxy"] },
    ],
  },
} as const
