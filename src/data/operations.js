export const operationsCaseStudies = [
  {
    id: "campus-program-event-delivery",
    title: "Campus Program & Event Delivery",
    organization: "Green River College",
    role: "Event & Program Coordinator",
    date: "May 2023 – June 2026",
    location: "Auburn, Washington",
    summary:
      "Planning and delivery of campus programs and large-scale events, with responsibility spanning coordination, resources, budgets, and repeatable planning workflows.",
    scope: [
      "Planned and executed 35+ annual campus programs and large-scale events serving 3,500+ participants.",
      "Coordinated teams of 15+ staff members, volunteers, and external partners.",
      "Managed annual program budgets totaling $45,000.",
    ],
    contribution: [
      "Coordinated procurement, vendor proposals, resource allocation, scheduling, and operational planning.",
      "Developed standardized project tracking and planning workflows for program preparation.",
    ],
    outcomes: [
      { value: "35+", label: "annual campus programs" },
      { value: "3,500+", label: "participants served" },
      { value: "$45,000", label: "annual program budgets" },
      { value: "25%", label: "less preparation time" },
    ],
    competencies: [
      "Program planning",
      "Event operations",
      "Team coordination",
      "Budget management",
      "Procurement",
      "Process improvement",
    ],
  },
  {
    id: "international-protocol-guest-operations",
    title: "International Protocol & Guest Operations",
    organization: "Expo 2020 Dubai",
    role: "Protocol & Guest Service Coordinator",
    date: "July 2021 – April 2022",
    location: "Dubai, UAE",
    summary:
      "Guest-service and operational coordination for international delegations in a large event environment.",
    scope: [
      "Coordinated guest services, accreditation, scheduling, and operational logistics for 50+ international delegations, VIPs, and government officials.",
    ],
    contribution: [
      "Worked with protocol, security, and event operations teams to coordinate guest-facing operations.",
      "Managed scheduling changes, guest-service escalations, and operational issues in a high-pressure environment.",
    ],
    outcomes: [{ value: "50+", label: "international delegations supported" }],
    competencies: [
      "Protocol coordination",
      "Guest services",
      "Scheduling",
      "Cross-cultural communication",
      "Operational coordination",
    ],
  },
  {
    id: "recruitment-workforce-coordination",
    title: "Recruitment & Workforce Coordination",
    organization: "Expo 2020 Dubai",
    role: "HR & Workforce Operations Intern",
    date: "June 2021 – July 2021",
    location: "Dubai, UAE",
    summary:
      "Recruitment administration and workforce coordination supporting high-volume staffing initiatives.",
    scope: [
      "Conducted 130+ candidate interviews supporting workforce planning and staffing initiatives.",
    ],
    contribution: [
      "Coordinated candidate screening, interview scheduling, recruitment documentation, and onboarding activities.",
      "Improved recruitment tracking and scheduling workflows.",
    ],
    outcomes: [
      { value: "130+", label: "candidate interviews" },
      { value: "25%", label: "reduction in turnaround time" },
    ],
    competencies: [
      "Interview coordination",
      "Workforce planning",
      "Recruitment administration",
      "Scheduling",
      "Process improvement",
    ],
  },
];

export function getOperationsCaseStudy(id) {
  return operationsCaseStudies.find((study) => study.id === id);
}
