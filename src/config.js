const config = {
	//网页元数据
	metaData: {
		title: '罗再勇的个人主页🎉',
		description: '欢迎来到罗再勇的奇妙世界！',
		keywords: 'Zaiyong,个人主页,个人网站',
		icon: '/favicon.ico'   //网页图标，支持外链
	},

	avatar: "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/avatar.jpg", // 头像
	welcometitle: "Hi, I'm Zaiyong Luo", // 标题

	// 颜色配置
	color: {
		themecolor: "#FFFFFF", // 主题颜色，推荐趋于亮白可带有轻微色调，例： #D1FFEC
		welcometitlecolor: "#FFFFFF", // 标题颜色 例： #7BFFC9
		turntablecolor1: "#FFFF00",  // 转盘渐变色一
		turntablecolor2: "#00FFFF"   // 转盘渐变色二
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
					"preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/shufnag-image-pre.webp", 
					"url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/shufang-image.png" 
      },
		},
		"mobile": {   //移动端
			"type": "pic",
			"datainfo": {
				"title": "0001",
				"preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image-pre3.webp",
				"url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image3.png"  //同理，随机移动端壁纸："url":"https://t.mwm.moe/mp"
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
		"如果你看到了这行字，说明我已经成功吸引到了你的注意力。",
		"今天的心情：代码写一半，咖啡洒键盘上，但我觉得它更香了。",
		"系统提示：当前用户已开启‘摆烂但不想被发现’模式。",
		"今日状态：人在美国，刚下飞机（其实是刚下床，头发像被飞机碾过）。",
		"刚写完代码，一运行：‘404 - 梦想未找到’。",
		"我不是懒，我只是在为地球节能做贡献（比如少动一下）。",
		"今天的心情像我的代码：看起来能跑，其实一堆 warning。",
		"刚和 Bug 战斗了8小时，它赢了，但我赢得了‘熬夜冠军’奖杯。",
		"系统正在加载中……（其实是我还没吃早饭）",
		"今天的心情：Ctrl+C，Ctrl+V，Ctrl+Z，Ctrl+人生。",
		"刚写了个 for 循环，结果它自己跑丢了，疑似叛逃去隔壁项目。",
		"我不是胖了，我只是把梦想存储成了脂肪。",
		"刚和产品经理谈完需求，现在需要一吨奶茶和两集《迪迦奥特曼》来疗伤。",
		"今日成就：成功把‘Hello World’拼成‘Hell World’，并调试了半小时。",
		"我的心情和 WiFi 信号一样：时强时弱，偶尔断连。",
		"刚梦见自己上线了百万并发系统，醒来发现连热水都烧不了。"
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
			{ "title": "海洋女孩", "preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/haiyang-image-pre.webp", "url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/haiyang-image.png" },
			{ "title": "书房夜晚", "preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/shufnag-image-pre.webp", "url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/shufang-image.png" },
			{ "title": "安逸舒适", "preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/anyi-image-pre.webp", "url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/anyi-image.png" },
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
			{ "title": "0001", "preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image-pre1.webp", "url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image1.png" },
			{ "title": "0002", "preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image1.png", "url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image2.png" },
			{ "title": "0003", "preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image-pre3.webp", "url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image3.png" },
			{ "title": "0004", "preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image-pre4.webp", "url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mobile-image4.png" },
			{ "title": "DfNHPPcc", "preview": "https://s21.ax1x.com/2025/07/23/pVG1uQ0.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVG1uQ0.jpg" },
			{ "title": "cZZwzhis", "preview": "https://s21.ax1x.com/2025/07/23/pVG1Vij.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVG1Vij.jpg" },
			{ "title": "aANKZHPX", "preview": "https://s21.ax1x.com/2025/07/23/pVGlIR1.md.jpg", "url": "https://s21.ax1x.com/2025/07/23/pVGlIR1.jpg" },
		],
		video: [
			{
				"title": "尼尔：机械纪元 团队",
				"preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/Nier-Automata-Team-pre.webm",
				"url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/Nier-Automata-Team.webm"
			},
			{
				"title": "向往航天的女孩",
				"preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/Toy-Aeroplane-pre.webm",
				"url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/Toy-Aeroplane.webm"
			},
			{
				"title": "世界很温柔《龙族》上杉绘梨衣",
				"preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/A2EF5E85-pre.mp4",
				"url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/A2EF5E85-pre.mp4"
			},
		],
		videoMobile: [
			{
				"title": "幻觉镇-gaako_illust",
				"preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/Hallucination_town-pre.mp4",
				"url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/Hallucination_town.mp4"
			},
			{
				"title": "chuva",
				"preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/chuva-pre.mp4",
				"url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/chuva.mp4"
			},
			{
				"title": "Doodle-小猫女仆降临",
				"preview": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/d12-pre.mp4",
				"url": "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/d12.mp4"
			},
		],
	},

	//项目卡片 其中 字段"show"控制初始卡片的text是否展开
	projectcards: [
		{ go: "🚀 前往", img: "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/boke.png", threeUrl: 'https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/boke2.png', title: "博客", subtitle: "「一个沉默的人，在网上叭叭叭」", text: "为什么我的代码总想跑路（指报错）。 如何用 `console.log` 治愈焦虑。《论 git commit 写错名字的 7 种补救姿势》。我不是话多的人，但写博客时，连 `undefined` 都比我有输出。", url: "https://blog.csdn.net/luozaiyong?spm=1010.2135.3001.5343", show: false },
		{ go: "📝 前往", img: "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/about-cover.png", threeUrl: 'https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/jianjie.png', title: "简介", subtitle: "「在代码与沉默之间，写下自己」", text: `欢迎你来逛逛，我可以保证三件事:1. 不会弹出“您有 99+ 条未读消息”,2. 不会诱导你下载 App,3. 如果你笑了，那一定是我的错。`, url: `https://www.zaiyong.top/my/?t=${Date.now()}`, show: false },
		{ go: "🍨 前往", img: "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/cyber-donation.png",threeUrl: 'https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/yaofan.png', title: "赛博要饭", subtitle: "赛博要饭-科技化缘 一码在手-天下我有", text: "这哪里是乞讨，分明是互联网时代的“云化缘”，扫码即功德，打赏即缘分。施主，随喜赞叹啊！", url: `https://www.zaiyong.top/sbyf/?t=${Date.now()}`, show: false },
		{ go: "👍 前往", img: "https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/feedback-cover.png",threeUrl: 'https://lay-user.oss-cn-shenzhen.aliyuncs.com/homepage/mess.png', title: "留言板", subtitle: "「随便说，我记着呢」", text: "别紧张，这不是问卷调查，也不会弹出“满意度评分”。我只是真心想听你说点啥——比如“这网站好看”或者“这人怕不是个憨批”。随便写，我扛得住。反正我已经把“被吐槽”写进每日待办清单了。", url: `https://www.zaiyong.top/im/mess?t=${Date.now()}`, show: false }
	],
	statement: [
		"备案号：鄂ICP备2025142150号-1",
		`Copyright © ${new Date().getFullYear()} Zaiyong Luo`
	],
}

export default config