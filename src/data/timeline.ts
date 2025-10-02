// Timeline data configuration file
// Used to manage data for the timeline page

export interface TimelineItem {
	id: string;
	title: string;
	description: string;
	type: "education" | "work" | "project" | "achievement";
	startDate: string;
	endDate?: string; // If empty, it means current
	location?: string;
	organization?: string;
	position?: string;
	skills?: string[];
	achievements?: string[];
	links?: {
		name: string;
		url: string;
		type: "website" | "certificate" | "project" | "other";
	}[];
	icon?: string; // Iconify icon name
	color?: string;
	featured?: boolean;
}

export const timelineData: TimelineItem[] = [
	{
		id: "catstack-studio-founding",
		title: "CatStack 工作室成立",
		description:
			"创立 CatStack 工作室，专注于 Minecraft 游戏开发和插件制作，开始了我们的游戏开发之旅。",
		type: "work",
		startDate: "2022-03-01",
		organization: "CatStack Studio",
		position: "创始人 & 主要开发者",
		skills: ["Java", "Minecraft Plugin Development", "Game Design"],
		achievements: [
			"成功创立工作室品牌",
			"确定了 Minecraft 游戏开发的主要方向",
			"开始学习 Bukkit/Spigot 插件开发",
		],
		icon: "simple-icons:minecraft",
		color: "#62B47A",
		featured: true,
	},
	{
		id: "huntergame-development-start",
		title: "HunterGame 项目启动",
		description:
			"开始开发 HunterGame - 一款创新的 Minecraft 多人在线竞技游戏，融合了生存、PvP 和策略元素。",
		type: "project",
		startDate: "2022-06-01",
		skills: ["Java", "Bukkit API", "Game Design", "Multiplayer Architecture"],
		achievements: [
			"设计了创新的猎人与逃生者游戏机制",
			"实现了复杂的多人在线游戏逻辑",
			"开发了自定义的技能系统和道具系统",
		],
		icon: "material-symbols:sports-esports",
		color: "#FF6B35",
		featured: true,
	},
	{
		id: "server-infrastructure",
		title: "Minecraft 服务器基础设施搭建",
		description:
			"搭建了稳定可靠的 Minecraft 服务器基础设施，支持多个游戏模式和大量在线玩家。",
		type: "project",
		startDate: "2023-04-01",
		endDate: "2023-06-15",
		skills: ["Java", "Python", "Linux", "Server Management"],
		achievements: [
			"搭建了可用的服务器集群",
			"实现了自动化的服务器监控和维护"
		],
		icon: "material-symbols:dns",
		color: "#059669",
	},
	{
		id: "plugin-architecture-design",
		title: "插件架构设计与优化",
		description:
			"设计了模块化的插件架构，提高了代码的可维护性和扩展性。",
		type: "achievement",
		startDate: "2023-07-01",
		endDate: "2023-09-30",
		skills: ["Java", "Design Patterns", "Software Architecture"],
		achievements: [
			"设计了可扩展的插件框架",
			"实现了插件间的松耦合通信机制",
			"提高了开发效率和代码质量",
		],
		icon: "material-symbols:architecture",
		color: "#7C3AED",
	},
	{
		id: "community-building",
		title: "游戏社区建设",
		description:
			"建立并管理 CatStack 游戏社区，为玩家提供交流平台和技术支持。",
		type: "work",
		startDate: "2023-10-01",
		organization: "CatStack Studio",
		position: "社区管理员",
		skills: ["Community Management", "Player Support", "Event Planning"],
		achievements: [
			"建立了活跃的 QQ 群聊社区",
			"组织了多次线上游戏活动",
			"维护了良好的社区氛围和玩家关系",
		],
		icon: "material-symbols:groups",
		color: "#10B981",
	},
	{
		id: "java-mastery",
		title: "Java 编程技能精进",
		description:
			"深入学习 Java 编程语言，专注于 Minecraft 插件开发和游戏服务器编程。",
		type: "education",
		startDate: "2022-03-01",
		endDate: "2024-04-01",
		skills: ["Java", "Object-Oriented Programming", "Multithreading"],
		achievements: [
			"掌握了 Java 高级特性和最佳实践",
			"精通 Bukkit/Spigot API 开发",
			"具备了2年以上的实际项目经验",
		],
		icon: "logos:java",
		color: "#ED8B00",
	},
];

// Get timeline statistics
export const getTimelineStats = () => {
	const total = timelineData.length;
	const byType = {
		education: timelineData.filter((item) => item.type === "education").length,
		work: timelineData.filter((item) => item.type === "work").length,
		project: timelineData.filter((item) => item.type === "project").length,
		achievement: timelineData.filter((item) => item.type === "achievement")
			.length,
	};

	return { total, byType };
};

// Get timeline items by type
export const getTimelineByType = (type?: string) => {
	if (!type || type === "all") {
		return timelineData.sort(
			(a, b) =>
				new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
		);
	}
	return timelineData
		.filter((item) => item.type === type)
		.sort(
			(a, b) =>
				new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
		);
};

// Get featured timeline items
export const getFeaturedTimeline = () => {
	return timelineData
		.filter((item) => item.featured)
		.sort(
			(a, b) =>
				new Date(b.startDate).getTime() - new Date(a.startDate).getTime(),
		);
};

// Get current ongoing items
export const getCurrentItems = () => {
	return timelineData.filter((item) => !item.endDate);
};

// Calculate total work experience
export const getTotalWorkExperience = () => {
	const workItems = timelineData.filter((item) => item.type === "work");
	let totalMonths = 0;

	workItems.forEach((item) => {
		const startDate = new Date(item.startDate);
		const endDate = item.endDate ? new Date(item.endDate) : new Date();
		const diffTime = Math.abs(endDate.getTime() - startDate.getTime());
		const diffMonths = Math.ceil(diffTime / (1000 * 60 * 60 * 24 * 30));
		totalMonths += diffMonths;
	});

	return {
		years: Math.floor(totalMonths / 12),
		months: totalMonths % 12,
	};
};
