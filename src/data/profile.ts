import type {
	Profile,
	About,
	Experience,
	Education,
	SkillGroup,
} from "./types";

export const profile: Profile = {
	name: "Parth Mital",
	role: "Computer Science student, software developer, and AI engineer",
	tagline:
		"Building production software, AI pipelines, and full-stack systems measured by real users, real data, and working deployments.",
	resumeUrl: "/Parth_Mital_Resume.pdf",
	focusAreas: [
		"Production software",
		"Applied AI systems",
		"Data-heavy workflows",
		"Creative tooling",
	],
	proofPoints: [
		{ value: "599", label: "Vitest tests in ERP CI" },
		{ value: "127K+", label: "legacy rows migrated" },
		{ value: "12", label: "MRI architectures benchmarked" },
		{ value: "60+", label: "daily production users" },
	],
	contacts: [
		{
			label: "Email",
			value: "parth.mital.2004@gmail.com",
			href: "mailto:parth.mital.2004@gmail.com",
		},
		{
			label: "GitHub",
			value: "@parthmital",
			href: "https://github.com/parthmital",
		},
		{
			label: "LinkedIn",
			value: "in/parthmital",
			href: "https://linkedin.com/in/parthmital",
		},
	],
};

export const about: About = {
	paragraphs: [
		"I'm a Computer Science student at VIT Vellore working across full-stack engineering, AI systems, and computer vision, with recent work spanning an ERP rebuild, OCR/document pipelines, and medical imaging.",
		"On the software side, I have shipped Next.js, TypeScript, Prisma, PostgreSQL, Fastify, FastAPI, Docker, and REST API systems used in production workflows.",
		"On the AI side, I have worked with YOLOv8, MobileNetV3, TensorFlow Lite, ONNX Runtime, LLM pipelines, EasyOCR, PyMuPDF, and deep learning benchmarks for MRI analysis.",
		"I still care about creative tools - Figma, Blender, Adobe apps, video, and music - because they make interfaces and outputs feel considered, not just functional.",
	],
	notes: [
		{
			label: "Software",
			text: "Production web systems, APIs, databases, deployment, and workflow tooling.",
		},
		{
			label: "AI",
			text: "Computer vision, OCR, LLM pipelines, model training, and evaluation.",
		},
		{
			label: "Creative",
			text: "Design, 3D, video, and audio tools used to make outputs feel considered.",
		},
	],
};

export const experience: Experience = [
	{
		company: "Concept Marketing",
		role: "Sole Developer & Maintainer (Contract)",
		period: "June 2026 to July 2026",
		summary:
			"Over 60 people at an HVAC dealership relied on an ERP that worked only while one office PC was switched on.",
		highlights: [
			"Migrated the ASP.NET & C# system to Next.js, TypeScript & PostgreSQL on Vercel & Supabase, so staff can use it from any device. I still handle every fix & request.",
			"Built dispatch, inventory, vehicle logs, GST billing & a technician portal with on-screen signatures, shaped by near-daily talks with staff.",
			"Scheduled daily jobs that raise service calls, move expired warranties to maintenance contracts & draft renewal quotations.",
			"Prevented duplicate contracts during simultaneous approvals & Excel, PDF or Word imports with a PostgreSQL advisory lock.",
			"Compressed 2,107 signatures from 29.0 MB of PNG to 2.6 MB of SVG, cutting the test database from 107 MB to 75 MB.",
			"Secured it with deny-by-default routes, row-level security & daily GPG-encrypted backups. Checks include 641 passing Vitest tests, 16 Playwright specs & a replay of 5,589 API responses.",
		],
	},
	{
		company: "IntelGrader (LearnLine Edustation)",
		role: "AI Engineer Intern",
		period: "June 2026 to July 2026",
		summary:
			"IntelGrader's graders need legible answer-sheet scans, and its students need questions & lessons.",
		highlights: [
			"Built Android page capture into the grading portal with Kotlin & CameraX. It crops, straightens & scores each page on the phone.",
			"Quantised its MobileNetV3-Small quality model to FP16 TFLite, from 12.51 MB to 2.19 MB, with a test MAE of 0.1187.",
			"Labelled 100 answer sheets & trained YOLOv8s to mask crossed-out work before OCR (0.2827 mAP@50 on 17 test images). Unclear edits go to manual review.",
			"Trained ResNet50 embeddings on 3,946 pages to group handwriting. NMI was 0.796 on 588 test pages, but 76 of 79 submissions split, so people still review the groups.",
			"Converted a 280-page textbook into 1,033 questions, 105 tables & 383 crops with PyMuPDF. Cached OCR for 4,574 exam pages & curated 216 JEE questions with Amazon Bedrock.",
			"Generated HTML lessons with Bedrock, allowing six tries to pass Playwright & axe. Prototyped a 53.235 s narrated doodle lecture with Groq, Kokoro & FFmpeg.",
		],
	},
];

export const education: Education = [
	{
		school: "Vellore Institute of Technology, Vellore",
		degree: "B.Tech, Computer Science & Engineering Core",
		period: "2023 - 2027",
		gpa: "CGPA 8.75 / 10",
	},
	{
		school: "Green Valley High School, Vadodara",
		degree: "11th & 12th Grade",
		period: "2021 - 2023",
		gpa: "91.8% in 12th Grade Board Exams",
	},
	{
		school: "Anand Vidya Vihar, Vadodara",
		degree: "Till 10th Grade",
		period: "2011 - 2021",
		gpa: "94.2% in 10th Grade Board Exams",
	},
];

export const technicalSkillGroups: SkillGroup[] = [
	{
		label: "Languages",
		items: ["C", "C++", "Java", "Python", "TypeScript", "JavaScript"],
	},
	{
		label: "AI/ML",
		items: [
			"Machine Learning",
			"Deep Learning",
			"Computer Vision",
			"NLP",
			"Model Training",
			"Feature Engineering",
			"ETL",
		],
	},
	{
		label: "Software",
		items: [
			"Full-stack Engineering",
			"Frontend",
			"Backend",
			"REST APIs",
			"Authentication",
			"Databases",
		],
	},
	{
		label: "Cloud & DevOps",
		items: ["AWS", "Docker", "Cloud Deployment", "Containerization"],
	},
	{
		label: "Coursework",
		items: [
			"Data Structures & Algorithms",
			"OOP",
			"Operating Systems",
			"Computer Networks",
			"Digital Systems",
			"Microprocessors",
		],
	},
];

export const creativeSkillGroups: SkillGroup[] = [
	{
		label: "UI/UX & Design",
		items: [
			"Figma",
			"Adobe Photoshop",
			"Adobe Illustrator",
			"Adobe Lightroom Classic",
			"Topaz Photo AI",
		],
	},
	{
		label: "3D Modelling & Texturing",
		items: [
			"Blender",
			"Adobe Substance Painter",
			"Unreal Engine",
			"Marmoset Toolbag",
			"RizomUV",
			"Topogun",
			"Gaea",
			"Adobe Substance Sampler",
		],
	},
	{
		label: "Video Editing & Motion Graphics",
		items: [
			"Adobe After Effects",
			"Adobe Premiere Pro",
			"DaVinci Resolve",
			"FFmpeg",
			"Topaz Video AI",
			"Flow Frames",
		],
	},
	{
		label: "Music Production & Audio",
		items: [
			"Ableton Live Suite",
			"FL Studio",
			"Adobe Audition",
			"iZotope RX",
			"iZotope Ozone",
			"Antares Auto-Tune",
			"FabFilter Total Bundle",
		],
	},
];
