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
	watchConfig:{
		bgColor: '', // 背景色 - 始终显示
/* 		 bgGradient: {
			type: 'linear', // 渐变类型：linear（线性）或 radial（径向）
			angle: 135, // 线性渐变的角度RGB(75, 28, 68)
			colors: [
				{ color: 'rgba(24, 28, 48, 0.8)', position: 0 },    // 起始颜色
				{ color: 'rgba(55, 50, 97, 0.8)', position: 0.5 },  // 中间颜色
				{ color: 'rgba(75, 28, 68, 0.6)', position: 1 }     // 结束颜色
			]
		}, */
		faceColor: 'rgba(42, 33, 106,0.8)', // 圆形颜色
		faceImage: `${import.meta.env.VITE_IMG_CDN}/mobile-image-pre4.webp`, // 圆形背景图
		faceImageOpacity: 0.45, // 圆形背景图透明度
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
		"如果生活有快捷键，我希望是Ctrl+Z，撤销昨天说的蠢话。",
		"今天的心情状态：电量20%，急需充电（指咖啡因）。",
		"刚立下Flag要早睡，结果半夜还在刷手机，Flag倒得比多米诺骨牌还快。",
		"成年人的崩溃：想点外卖，发现起送价要30，而我一个人只想吃15。",
		"我的减肥计划：周一开始。今天周三，计划已重启三次。",
		"刚刚对着镜子说‘你真棒’，镜子回了我一句‘你谁？’",
		"我的钱包和我的肚子一样，一个永远装不满，一个永远减不下去。",
		"今天的目标：完成昨天的计划，兑现前天的承诺，实现大前天的梦想。",
		"别人的周一：元气满满。我的周一：元‘弃’满满。",
		"刚刚想认真工作，结果发现今天是周六。好险，差点就努力了。",
		"我的健身卡：除了办卡那天，再也没见过健身房。",
		"今天终于早起了，然后发现无事可做，只好回去睡个回笼觉。",
		"成年人的友谊：聊天记录里全是‘哈哈哈’和‘笑死’，实际见面：‘最近怎么样？’‘还行’。",
		"我的时间管理：上午玩手机，下午玩手机，晚上躺在床上想‘今天时间都去哪了’。",
		"刚刚发誓要存钱，然后淘宝给我发了‘满300减30’的优惠券。这能怪我吗？",
		"我的厨艺水平：能把生的做成熟的，但味道全靠运气。",
		"今天的心情就像天气预报，说变就变，而且不准。",
		"我的社交状态：线上重拳出击，线下唯唯诺诺。",
		"刚洗完车就下雨，这大概就是‘人生如戏，全靠天意’。",
		"我的睡眠质量：晚上睡不着，早上起不来，午睡醒不来。",
		"今天的目标是完成昨天设定的今天的目标，但昨天忘了设定。",
		"我的记忆力：能记住十年前的同学名字，但记不住昨天把钥匙放哪了。",
		"购物车里的东西：放着放着就下架了，像极了错过的青春。",
		"我的工作效率：deadline是第一生产力，第二生产力是第二个deadline。",
		"刚刚想展现一下幽默感，结果冷场了。现在我是冷笑话大师。",
		"我的计划：今年一定要脱单。现实：连快递都不想下楼拿。",
		"今天的状态：身体在上班，灵魂在度假，钱包在哭泣。",
		"我的生活：一边熬夜，一边搜索‘熬夜的危害’。",
		"刚刚下定决心学一门新技能，然后打开了游戏。明天一定！",
		"我的运动量：每天手指在屏幕上滑动，算不算有氧运动？",
		"今天的心情：像拆盲盒，打开前充满期待，打开后‘哦，又是这个’。",
		"我的存钱计划：月初‘我要存钱！’，月末‘钱都去哪了？’。",
		"刚想认真生活，发现今天已经快过完了。那就从明天开始吧！",
		"我的手机相册：一半是截屏，另一半是‘等会再看’的文章。",
		"今天的目标：把昨天拖到今天的事情做完。结果：拖到了明天。",
		"我的房间整洁程度：平时乱中有序，要找东西时乱中无序。",
		"刚刚想发朋友圈，打了半天字又删了。算了，还是点赞吧。",
		"我的时间观念：5分钟=半小时，马上=两小时，快了=明天。",
		"今天的心情：像坐过山车，但别人坐的是欢乐谷，我坐的是小区门口的摇摇车。",
		"我的理想：周游世界。现实：小区门口的外卖都吃遍了。"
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
		}
	],
	statement: [
		"备案号：鄂ICP备2025142150号-1",
		`Copyright © ${new Date().getFullYear()} Zaiyong Luo`
	],
}

export default config