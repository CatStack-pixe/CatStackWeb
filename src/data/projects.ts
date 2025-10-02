// Project data configuration file
// Used to manage data for the project display page

export interface Project {
	id: string;
	title: string;
	description: string;
	image: string;
	category: "web" | "mobile" | "desktop" | "other";
	techStack: string[];
	status: "completed" | "in-progress" | "planned";
	liveDemo?: string;
	sourceCode?: string;
	startDate: string;
	endDate?: string;
	featured?: boolean;
	tags?: string[];
}

export const projectsData: Project[] = [
	{
		id: "huntergame",
		title: "HunterGame 猎人游戏",
		description:
			"充满策略和竞技元素的 Minecraft 服务器游戏，玩家需要在复杂环境中生存、狩猎，体验紧张刺激的对战乐趣。",
		image: "",
		category: "other",
		techStack: ["Java", "Minecraft Plugin API", "MySQL", "Redis"],
		status: "in-progress",
		startDate: "2022-08-22",
		featured: true,
		tags: ["游戏开发", "Minecraft", "多人在线", "竞技"],
	},
	{
		id: "minecraft-server-infrastructure",
		title: "Minecraft 服务器基础设施",
		description:
			"高可用性的 Minecraft 服务器架构，包括负载均衡、数据备份、性能监控等完整的运维解决方案。",
		image: "",
		category: "other",
		techStack: ["Java", "Python", "Docker", "Linux", "MySQL", "Redis"],
		status: "completed",
		startDate: "2022-10-01",
		endDate: "2023-03-15",
		tags: ["服务器架构", "运维", "监控", "自动化"],
	},
];

// Get project statistics
export const getProjectStats = () => {
	const total = projectsData.length;
	const completed = projectsData.filter((p) => p.status === "completed").length;
	const inProgress = projectsData.filter(
		(p) => p.status === "in-progress",
	).length;
	const planned = projectsData.filter((p) => p.status === "planned").length;

	return {
		total,
		byStatus: {
			completed,
			inProgress,
			planned,
		},
	};
};

// Get projects by category
export const getProjectsByCategory = (category?: string) => {
	if (!category || category === "all") {
		return projectsData;
	}
	return projectsData.filter((p) => p.category === category);
};

// Get featured projects
export const getFeaturedProjects = () => {
	return projectsData.filter((p) => p.featured);
};

// Get all tech stacks
export const getAllTechStack = () => {
	const techSet = new Set<string>();
	projectsData.forEach((project) => {
		project.techStack.forEach((tech) => {
			techSet.add(tech);
		});
	});
	return Array.from(techSet).sort();
};
