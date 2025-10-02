// Skill data configuration file
// Used to manage data for the skill display page

export interface Skill {
	id: string;
	name: string;
	description: string;
	icon: string; // Iconify icon name
	category: "frontend" | "backend" | "database" | "tools" | "other";
	level: "beginner" | "intermediate" | "advanced" | "expert";
	experience: {
		years: number;
		months: number;
	};
	projects?: string[]; // Related project IDs
	certifications?: string[];
	color?: string; // Skill card theme color
}

export const skillsData: Skill[] = [
	{
		id: "java",
		name: "Java",
		description:
			"专精 Minecraft 插件开发的 Java 编程，具备丰富的游戏服务器开发经验，熟练掌握面向对象编程和多线程处理。",
		icon: "logos:java",
		category: "backend",
		level: "advanced",
		experience: { years: 2, months: 1 },
		projects: ["huntergame", "minecraft-server-infrastructure"],
		color: "#ED8B00",
	},
	{
		id: "python",
		name: "Python",
		description:
			"用于服务器管理、数据分析和自动化脚本开发的 Python 编程，在 Minecraft 服务器运维和数据处理方面有实际应用经验。",
		icon: "logos:python",
		category: "backend",
		level: "intermediate",
		experience: { years: 1, months: 0 },
		projects: ["minecraft-server-infrastructure"],
		color: "#3776AB",
	},
	{
		id: "minecraft-plugin-dev",
		name: "Minecraft 插件开发",
		description:
			"深度定制 Minecraft 游戏机制的专业技能，包括服务器插件架构设计、游戏平衡性调整、多人在线游戏开发等核心能力。",
		icon: "simple-icons:minecraft",
		category: "other",
		level: "advanced",
		experience: { years: 2, months: 0 },
		projects: ["huntergame"],
		color: "#62B47A",
	},
];

// Get skill statistics
export const getSkillStats = () => {
	const total = skillsData.length;
	const byLevel = {
		beginner: skillsData.filter((s) => s.level === "beginner").length,
		intermediate: skillsData.filter((s) => s.level === "intermediate").length,
		advanced: skillsData.filter((s) => s.level === "advanced").length,
		expert: skillsData.filter((s) => s.level === "expert").length,
	};
	const byCategory = {
		frontend: skillsData.filter((s) => s.category === "frontend").length,
		backend: skillsData.filter((s) => s.category === "backend").length,
		database: skillsData.filter((s) => s.category === "database").length,
		tools: skillsData.filter((s) => s.category === "tools").length,
		other: skillsData.filter((s) => s.category === "other").length,
	};

	return { total, byLevel, byCategory };
};

// Get skills by category
export const getSkillsByCategory = (category?: string) => {
	if (!category || category === "all") {
		return skillsData;
	}
	return skillsData.filter((s) => s.category === category);
};

// Get advanced skills
export const getAdvancedSkills = () => {
	return skillsData.filter(
		(s) => s.level === "advanced" || s.level === "expert",
	);
};

// Calculate total years of experience
export const getTotalExperience = () => {
	const totalMonths = skillsData.reduce((total, skill) => {
		return total + skill.experience.years * 12 + skill.experience.months;
	}, 0);
	return {
		years: Math.floor(totalMonths / 12),
		months: totalMonths % 12,
	};
};
