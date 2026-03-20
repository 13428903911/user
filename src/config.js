const config = {
	//网页元数据
	metaData: {
		title: '罗再勇的个人主页🎉',
		description: '欢迎来到罗再勇的奇妙世界！',
		keywords: 'Zaiyong,个人主页,个人网站',
		icon: '/favicon.ico'   //网页图标，支持外链
	},

	avatar: `${import.meta.env.VITE_IMG_CDN}/avatar.jpg`, // 头像
	welcometitle: "Hi, I'm Zaiyong Luo", // 标题

	// 颜色配置
	color: {
		themecolor: "#FFFFFF", // 主题颜色，推荐趋于亮白可带有轻微色调，例： #D1FFEC
		welcometitlecolor: "#FFFFFF", // 标题颜色 例： #7BFFC9
	},

	// 时钟配置
	watchBgList: [
		{ 
			title: '创意文字', 
			url: `${import.meta.env.VITE_IMG_CDN}/watch4.jpeg`,
			type: 'watch'
		 },
		{
			title: '银河',
			url: `${import.meta.env.VITE_IMG_CDN}/watch3.jpeg`,
			type: 'watch'
		},
		{
			title: '摩天轮',
			url: `${import.meta.env.VITE_IMG_CDN}/watch2.jpeg`,
			type: 'watch'
		},
		{
			title: '星空',
			url: `${import.meta.env.VITE_IMG_CDN}/watch1.jpeg`,
			type: 'watch'
		},
		{
			title: '星空',
			url: `${import.meta.env.VITE_IMG_CDN}/watch5.jpeg`,
			type: 'watch'
		},
		{
			title: '星空',
			url: `${import.meta.env.VITE_IMG_CDN}/watch6.jpg`,
			type: 'watch'
		},
		{
			title: '星空',
			url: `${import.meta.env.VITE_IMG_CDN}/watch7.jpeg`,
			type: 'watch'
		},
		{
			title: '星空',
			url: `${import.meta.env.VITE_IMG_CDN}/watch8.png`,
			type: 'watch'
		},
		{
			title: '星空',
			url: `${import.meta.env.VITE_IMG_CDN}/watch9.jpeg`,
			type: 'watch'
		},
		{
			title: '星空',
			url: `${import.meta.env.VITE_IMG_CDN}/watch10.jpeg`,
			type: 'watch'
		}
	],
	watchConfig:{
		bgColor: '', // 背景色 - 始终显示
/*  		 bgGradient: {
			type: 'linear', // 渐变类型：linear（线性）或 radial（径向）
			angle: 135, // 线性渐变的角度RGB(75, 28, 68)
			colors: [
				{ color: 'rgba(24, 28, 48, 0.8)', position: 0 },    // 起始颜色
				{ color: 'rgba(55, 50, 97, 0.8)', position: 0.5 },  // 中间颜色
				{ color: 'rgba(75, 28, 68, 0.6)', position: 1 }     // 结束颜色
			]
		},  */
		faceColor: 'rgba(42, 33, 106,0.8)', // 圆形颜色
		faceImage: `${import.meta.env.VITE_IMG_CDN}/watch4.jpeg`, // 圆形背景图
		faceImageOpacity: 0.8, // 圆形背景图透明度
		showBackgroundCircle: true,
		hourColor: '#FFFFFF', // 时钟颜色
		minuteColor: '#FFFFFF', // 分钟颜色
		secondColor: '#f00', // 秒针颜色
		textColor: '#2c3e50', // 文字颜色
		majorTickColor: '#FFFFFF', // 大刻度颜色
		minorTickColor: '#E5E5E5', // 小刻度颜色
		centerDotColor: '#f00', // 中心点颜色
		showBackgroundCircle: true, // 不显示背景圆
		backgroundBlur: 1, // 背景模糊程度
		backgroundOpacity: 0.8, // 背景透明度
		backgroundBrightness: 1,
		weatherCity: '深圳', // 或者 'beijing'
    showWeather: true, // 显示天气
    autoUpdateWeather: true, // 自动更新天气
    updateInterval: 30 // 30分钟更新一次
	},

	brightness: 85, // 背景亮度 --%
	blur: 5, // 毛玻璃模糊效果

	// 我的标签
	tags: ['默然担当', '心思细腻', '待人温和', '言出必行', '偶有幽默', '少言务实', '理性思考'],

	// 默认背景壁纸
	background: {
		"pc": {   //pc端
			"type": "pic",   //"pic":静态壁纸;"video":动态壁纸
			"datainfo":{
				"title": "书房夜晚", 
				"preview": `${import.meta.env.VITE_IMG_CDN}/shufnag-image-pre.webp`, 
				"url":`${import.meta.env.VITE_IMG_CDN}/shufang-image.png` 
      },
		},
		"mobile": {   //移动端
			"type": "pic",
			"datainfo": {
				"title": "0001",
				"preview": `${import.meta.env.VITE_IMG_CDN}/mobile-image-pre3.webp`,
				"url": `${import.meta.env.VITE_IMG_CDN}/mobile-image3.png`  //同理，随机移动端壁纸："url":"https://t.mwm.moe/mp"
			}
		}
	},

	//极坐标图数据
	polarChart:  [
		{ label: 'Vue.js',color: "#d7de4d", value: 85 },
    { label: 'React',color: "#008ee0", value: 88 },
    { label: 'JavaScript',color: "#24d0ff", value: 50 },
		{ label: 'Node', color: "#0320deff", value: 60 },
		{ label: 'uni-app',color: "#03dea3",  value: 90 },
		{ label: 'pinia',color: "#d7de4d",  value: 70 },
		{ label: 'vuex',color: "#deab03ff",  value: 65 },
		{ label: 'ts', color: "#4103deff", value: 72 },
		{ label: 'html',color: "#de0369ff",  value: 90 },
		{ label: 'css', color: "#bdde03ff", value: 80 },
		{ label: 'sass',color: "#03de33ff",  value: 85 }
	],

	//社交按钮
	//社交按钮，图标使用mdi图标（https://pictogrammers.com/library/mdi/），复制图标名称即可
	socialPlatformIcons: [
		{ icon: "mdi-git", link: "https://gitee.com/duguluo/my-page" },
		{ icon: "mdi-email", link: "mailto:1667078231@qq.com" },
		{ icon: "mdi-qqchat", link: "https://im.qq.com/" },
		{ icon: "mdi-wechat", link: "https://wx.qq.com/" },
		{ icon: "mdi-youtube", link: "https://www.youtube.com" },
		{ icon: "mdi-facebook", link: "https://www.facebook.com" }
	],

	//打字机
	typeWriterStrings: [
		"生活就像个调皮的孩子 🧒，总在你最不想它出现的时候，给你安排上一个‘惊喜’🎁。",
		"我的人生信条：不靠运气，只靠‘运气不好’来证明自己有多努力 💪。",
		"我努力了很久，终于明白：不是我不行，是这个世界太‘公平’了 🤷‍♂️。",
		"我决定改变自己，从今天起，不再做那个‘我’了 😵‍💫。",
		"别看我表面上很佛系 🧘‍♂️，其实内心在疯狂地‘内卷’ 🧠。",
		"别人的人生是剧本 🎭，我的人生是直播 📺，而且还是‘无限回放’模式 🔄。",
		"我最大的优点就是：能很快地意识到自己是个‘废物’ 😂。",
		"我的座右铭：‘躺平’不是懒惰，是‘深度思考’的另一种表达 🤔。",
		"我坚信：只要坚持，总会遇到‘不值得坚持’的事 🤯。",
		"我的梦想很简单：成为一个‘普通人’ 🤷‍♀️，但好像越来越难了 🤔。",
		"生活是一场大型‘自我安慰’表演 🎭，我只是个不太合格的演员 🎭。",
		"我的人生观：先苦后甜 🍭，苦得够呛 💀，甜得刚好能撑到下一次苦 😅。"
	],

	//音乐播放配置，采用MetingJS Api(https://github.com/metowolf/MetingJS)
	musicPlayer: {
		server: 'tencent',  //服务提供商 --网易云音乐
		type: 'playlist',   //歌单类型
		id: '9560573660'  //歌单id ---> music.163.com/#/playlist?id=2028178887
	},

	//壁纸数据 -----可以将壁纸文件上传到图床获取网络直链。若想调用api，请前往脚本自行修改逻辑
	wallpaper: {
		pic: [
			{ "title": "海洋女孩", "preview":  `${import.meta.env.VITE_IMG_CDN}/haiyang-image-pre.webp`, "url":  `${import.meta.env.VITE_IMG_CDN}/haiyang-image.png` },
			{ "title": "书房夜晚", "preview":  `${import.meta.env.VITE_IMG_CDN}/shufnag-image-pre.webp`, "url":  `${import.meta.env.VITE_IMG_CDN}/shufang-image.png` },
			{ "title": "安逸舒适", "preview":  `${import.meta.env.VITE_IMG_CDN}/anyi-image-pre.webp`, "url":  `${import.meta.env.VITE_IMG_CDN}/anyi-image.png` },
			{ "title": "jswcMaMj", "preview": "https://s21.ax1x.com/2025/07/23/pVGli59.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGli59.jpg" },
			{ "title": "pgtTqoqq", "preview": "https://s21.ax1x.com/2025/07/23/pVGlmDO.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGlmDO.jpg" },
			{ "title": "cvKMKhue", "preview": "https://s21.ax1x.com/2025/07/23/pVGlNqS.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGlNqS.jpg" },
			{ "title": "XpxvQVoP", "preview": "https://s21.ax1x.com/2025/07/23/pVGlfIJ.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGlfIJ.jpg" },
			{ "title": "fVEEjEOA", "preview": "https://s21.ax1x.com/2025/07/23/pVGlEgx.md.webp", "url": "https://s21.ax1x.com/2025/07/23/pVGlEgx.webp" },
			{ "title": "jgnIKMpd", "preview": "https://s21.ax1x.com/2025/07/23/pVGldaQ.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGldaQ.jpg" },
			{ "title": "mgqyySeh", "preview": "https://s21.ax1x.com/2025/07/23/pVGl82t.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGl82t.jpg" },
			{ "title": "dSXZfZp", "preview": "https://s21.ax1x.com/2025/07/23/pVGlaVg.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGlaVg.jpg" },
		],
		picMobile: [
			{ "title": "0001", "preview":  `${import.meta.env.VITE_IMG_CDN}/mobile-image-pre1.webp`, "url":  `${import.meta.env.VITE_IMG_CDN}/mobile-image1.png` },
			{ "title": "0002", "preview":  `${import.meta.env.VITE_IMG_CDN}/mobile-image1.png`, "url":  `${import.meta.env.VITE_IMG_CDN}/mobile-image2.png` },
			{ "title": "0003", "preview":  `${import.meta.env.VITE_IMG_CDN}/mobile-image-pre3.webp`, "url":  `${import.meta.env.VITE_IMG_CDN}/mobile-image3.png` },
			{ "title": "0004", "preview":  `${import.meta.env.VITE_IMG_CDN}/mobile-image-pre4.webp`, "url":  `${import.meta.env.VITE_IMG_CDN}/mobile-image4.png` },
			{ "title": "DfNHPPcc", "preview": "https://s21.ax1x.com/2025/07/23/pVG1uQ0.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVG1uQ0.jpg" },
			{ "title": "cZZwzhis", "preview": "https://s21.ax1x.com/2025/07/23/pVG1Vij.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVG1Vij.jpg" },
			{ "title": "aANKZHPX", "preview": "https://s21.ax1x.com/2025/07/23/pVGlIR1.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGlIR1.jpg" },
		],
		video: [
			{
				"title": "尼尔：机械纪元 团队",
				"preview":  `${import.meta.env.VITE_IMG_CDN}/Nier-Automata-Team-pre.webm`,
				"url":  `${import.meta.env.VITE_IMG_CDN}/Nier-Automata-Team.webm`
			},
			{
				"title": "向往航天的女孩",
				"preview":  `${import.meta.env.VITE_IMG_CDN}/Toy-Aeroplane-pre.webm`,
				"url":  `${import.meta.env.VITE_IMG_CDN}/Toy-Aeroplane.webm`
			},
			{
				"title": "世界很温柔《龙族》上杉绘梨衣",
				"preview":  `${import.meta.env.VITE_IMG_CDN}/A2EF5E85-pre.webm`,
				"url":  `${import.meta.env.VITE_IMG_CDN}/A2EF5E85.webm`
			},
		],
		videoMobile: [
			{
				"title": "幻觉镇-gaako_illust",
				"preview":  `${import.meta.env.VITE_IMG_CDN}/Hallucination_town-pre.mp4`,
				"url":  `${import.meta.env.VITE_IMG_CDN}/Hallucination_town.mp4`
			},
			{
				"title": "chuva",
				"preview": `${import.meta.env.VITE_IMG_CDN}/chuva-pre.mp4`,
				"url":  `${import.meta.env.VITE_IMG_CDN}/chuva.mp4`
			},
			{
				"title": "Doodle-小猫女仆降临",
				"preview":  `${import.meta.env.VITE_IMG_CDN}/d12-pre.mp4`,
				"url":  `${import.meta.env.VITE_IMG_CDN}/d12.mp4`
			},
		],
	},

	//项目卡片 其中 字段"show"控制初始卡片的text是否展开
	projectcards: [
		{ go: "🚀 前往", 
			img: `${import.meta.env.VITE_IMG_CDN}/boke.png`, 
			threeUrl:  `${import.meta.env.VITE_IMG_CDN}/boke2.png`, 
			title: "博客", 
			subtitle: "「一个沉默的人，在网上叭叭叭」", 
			text: "为什么我的代码总想跑路（指报错）。 如何用 `console.log` 治愈焦虑。《论 git commit 写错名字的 7 种补救姿势》。我不是话多的人，但写博客时，连 `undefined` 都比我有输出。", 
			url: "https://blog.csdn.net/luozaiyong?spm=1010.2135.3001.5343", 
			show: false 
		},
		{ 
			go: "📝 前往", 
			img: `${import.meta.env.VITE_IMG_CDN}/about-cover.png`, 
			threeUrl:  `${import.meta.env.VITE_IMG_CDN}/jianjie.png`, 
			title: "简介", 
			subtitle: "「在代码与沉默之间，写下自己」", 
			text: `欢迎你来逛逛，我可以保证三件事:1. 不会弹出“您有 99+ 条未读消息”,2. 不会诱导你下载 App,3. 如果你笑了，那一定是我的错。`, 
			url: `https://www.zaiyong.top/my/?t=${Date.now()}`, 
			show: false 
		},
		 { 
			go: "🔗 生成",  // 这里可以改用其他图标
			img: `${import.meta.env.VITE_IMG_CDN}/code-img-bg.jpg`, // 需要准备二维码工具封面图
			threeUrl:  `${import.meta.env.VITE_IMG_CDN}/code-img-3d.png`, // 需要准备3D效果图
			title: "二维码生成器", 
			subtitle: "「把任何东西变成二维码，扫一扫就带走」", 
			text: "链接太长记不住？Wi-Fi密码懒得念？想分享悄悄话又怕被截屏？试试二维码生成器！无论是网址、文字、联系方式，一键生成二维码。扫一扫，信息就到手。让你体验'码'上分享的快乐！", 
			url: `https://zaiyong.top/tools/create-qrcode.html`, 
			show: false  // 设为true显示
		},
		{ 
			go: "🍨 前往", 
			img: `${import.meta.env.VITE_IMG_CDN}/cyber-donation.png`,
			threeUrl:  `${import.meta.env.VITE_IMG_CDN}/yaofan.png`, 
			title: "赛博要饭", 
			subtitle: "赛博要饭-科技化缘 一码在手-天下我有", 
			text: "这哪里是乞讨，分明是互联网时代的“云化缘”，扫码即功德，打赏即缘分。施主，随喜赞叹啊！", 
			url: `https://www.zaiyong.top/sbyf/?t=${Date.now()}`, 
			show: false 
		},
		{ 
			go: "👍 前往", 
			img:  `${import.meta.env.VITE_IMG_CDN}/feedback-cover.png`,
			threeUrl:  `${import.meta.env.VITE_IMG_CDN}/mess.png`, 
			title: "留言板", 
			subtitle: "「随便说，我记着呢」", 
			text: "别紧张，这不是问卷调查，也不会弹出“满意度评分”。我只是真心想听你说点啥——比如“这网站好看”或者“这人怕不是个憨批”。随便写，我扛得住。反正我已经把“被吐槽”写进每日待办清单了。", 
			url: `https://www.zaiyong.top/im/mess?t=${Date.now()}`, 
			show: false 
		},
		{ 
			go: "📄 生成", 
			img: `${import.meta.env.VITE_IMG_CDN}/resume-cover.jpg`, // 简历封面图
			threeUrl: `${import.meta.env.VITE_IMG_CDN}/resume-3d.png`, // 简历3D效果图
			title: "简历生成器", 
			subtitle: "「让代码为你写一份完美的简历」", 
			text: "厌倦了Word里调整格式到崩溃？简历生成器来拯救你！只需填写信息，选择模板，一键生成专业简历。支持实时预览、多格式导出，还能生成专属简历二维码。让找工作也变得赛博朋克！", 
			url: `https://www.zaiyong.top/im/resume?t=${Date.now()}`, 
			show: false // 设为true可显示
		},
		{
			go: "🤖 对话",
			img: `${import.meta.env.VITE_IMG_CDN}/ai-chat-cover.jpg`,
			threeUrl: `${import.meta.env.VITE_IMG_CDN}/ai-chat-three.png`,
			title: "AI 对话",
			subtitle: "「通义千问 · 多轮对话」",
			text: "在本站打开独立对话页，和通义千问聊聊技术、文案或日常问题；支持连续追问，发送后会有加载提示。需在本机配置 API Key（.env.local）。",
			url: "?page=ai-chat",
			openSameTab: true,
			show: false
		}
	],
	statement: [
		"备案号：鄂ICP备2025142150号-1",
		`Copyright © ${new Date().getFullYear()} Zaiyong Luo`
	],
}

export default config