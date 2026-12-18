export interface TimelineItem {
	title: string;
	organization: string;
	period: string;
	description: string;
	tags?: string[];
	current?: boolean;
}

export const workExperience: TimelineItem[] = [
  {
    title: 'Student Developer',
    organization: 'Digital Future Lab',
    period: 'Summer 2026',
    description:
      'Improved the user interface and visual design of the existing web application for the SkilledWorkforce project, focusing on usability, visual consistency and dashboard functionality.',
    tags: [
      'Vue.js',
      'Web development',
      'UI/UX design',
      'Data visualization'
    ]
  },
  {
    title: 'Teaching Assistant',
    organization: 'CodeFever',
    period: 'September 2025 – Present',
    description:
      'Supporting children during programming lessons, helping them understand coding concepts, solve problems and develop their computational thinking skills through practical exercises.',
    tags: [
      'Programming education',
      'Teaching',
      'Communication',
      'Coaching'
    ],
    current: true
  },
  {
    title: 'Student Developer',
    organization: 'Digital Future Lab',
    period: 'Summer 2025',
    description:
      'Contributed to the WellFiciency research project, developing digital tools for workplace wellbeing monitoring, including a web-based survey platform and smartwatch functionality.',
    tags: [
      'React',
      'Firebase',
      'Wear OS',
      'Research'
    ]
  }
]

export const education: TimelineItem[] = [
	{
		title: "Master of Computer Science",
		organization: "Hasselt University",
		period: "2025 – 2027 (expected)",
		description:
			"Exploring human-computer interaction, software development and adaptive interactive systems. My master’s thesis focuses on adaptive digital guidance for manual assembly tasks using wearable technology and computer vision.",
		tags: ["HCI", "Software development", "Research", "Interactive technology"],
		current: true,
	},
	{
		title: "Bachelor of Computer Science",
		organization: "Hasselt University",
		period: "2022 – 2025",
		description:
			"Developed a foundation in programming, algorithms, software engineering and computer science. My bachelor’s thesis focused on the development of PhysioLytix, a platform for physical performance data analysis.",
		tags: [
			"Programming",
			"Algorithms",
			"Software engineering",
			"Data visualization",
		],
	},
	{
		title: "Secondary Education",
		organization: "Scholen Kindsheid Jesu",
		period: "2016 – 2022",
		description:
			"Graduated in Sciences and Mathematics (6 hours of mathematics per week), following an academic background in classical languages, mathematics and sciences.",
		tags: [
			"Latin (Year 1)",
			"Greek and Latin (Year 2)",
			"Latin and Mathematics (Years 3–4)",
			"Sciences and Mathematics (Years 5–6)",
		],
	},
];
