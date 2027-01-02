/*
 * SCTale 工坊 — 作品数据
 * ------------------------------------------------------------------
 * 新增一个作品：复制一个对象，改字段即可；图片按 assets/ 约定放好。
 * 下载地址一律指向 GitHub Releases 的资产直链。
 * 板块内按 release.date 倒序自动排序（新版本自动置顶），数组顺序不影响展示；
 * 工具区第一张自动用宽卡，不需要在数据里写 wide。
 * ------------------------------------------------------------------
 */
window.SCTALE_WORKSHOP = {
  profile: {
    name: "SCTale 工坊",
    author: "sctale",
    github: "https://github.com/sctale",
  },

  /*
   * 国内下载加速节点（第三方公益服务，会失效）。
   * 下载地址 = prefix + release.download。
   * ⚠️ 两个节点必须都保留（用户明确要求）：即使某个暂时不可用也不要删；
   *    app.js 内置 REQUIRED_MIRRORS 会在缺失时自动补齐，verify-site.mjs 会拦截少于两条。
   * 需要更换节点时，同时改这里与 app.js 的兜底列表。
   */
  mirrors: [
    { label: "国内加速 A", host: "gh-proxy.com", prefix: "https://gh-proxy.com/", recommended: true },
    { label: "国内加速 B", host: "ghproxy.net", prefix: "https://ghproxy.net/", recommended: false },
  ],
  mirrorCheckedAt: "2026-12-29",

  projects: [
    {
      "id": "starisland",
      "category": "game",
      "name": "星岛小队",
      "latin": "Star Island",
      "tint": "#A5D6A0",
      "icon": "assets/icons/starisland.png",
      "cover": "assets/covers/starisland.jpg",
      "tagline": "方块体素小队探索：捡零件、修信标、救伙伴、一起撤离。",
      "description": "给 7–12 岁孩子的方块体素小队探索 / 搜集 / 撤离游戏。带上芽芽、豆仔、团团去晴风草甸完成伙伴搜救、设施修复与自然观察；捡零件、修信标或风车、扫描自然样本，然后一起回到撤离点。没有枪械、血液和击杀奖励，冲突只用绕行、安抚、修理与诱导；完全离线、零权限、无广告、无付费。",
      "highlights": [
        "2 张方块地图 · 3 个任务：伙伴搜救 / 设施修复 / 自然观察",
        "3 名 AI 队友与 5 种非伤害工具，每局带 2 个",
        "16px 像素图集 + 体素角色，TapArena 同源方块风",
        "双槽原子存档、检查点补发；全离线、零权限"
      ],
      "shots": [
        "assets/shots/starisland-1.jpg",
        "assets/shots/starisland-2.jpg",
        "assets/shots/starisland-3.jpg",
        "assets/shots/starisland-4.jpg"
      ],
      "release": {
        "version": "0.2.3",
        "date": "2026-12-05",
        "at": "2026-12-05T14:14:00Z",
        "size": "27.3 MB",
        "platform": "Android",
        "download": "https://github.com/sctale/star-island/releases/download/v0.2.3/StarIsland-v0.2.3.apk",
        "page": "https://github.com/sctale/star-island/releases/tag/v0.2.3",
        "notes": [
          "存档改三槽轮换：写盘失败回滚，切后台/降级安装不丢档。",
          "修复长按续完、按钮失灵、围栏横杆、闸门/寻路错位；摇杆幅度驱动速度。",
          "体素 cull_back + 阴影收缩 + 调色板哈希；draws 与 primitives 大幅下降。"
        ]
      },
      "repo": "https://github.com/sctale/star-island"
    },

    {
      "id": "puffport",
      "category": "game",
      "name": "泡泡港回收队",
      "latin": "Puffport",
      "tint": "#F28C7A",
      "icon": "assets/icons/puffport.png",
      "cover": "assets/covers/puffport.jpg",
      "tagline": "2.5D 斜俯视搜集返航：上下左右找核心，躲开巨像回码头。",
      "description": "原创 Android 单机小游戏。进入 72×52 米的 2.5D 斜俯视漂浮回收港，自由上下左右探索房间、门洞与捷径；在 165 秒内搜集稀有物资、用 8 把原创科幻枪械和失控机器人交手，拿到能量核心后惊动回收巨像，抢在钳爪合拢前回到码头。没有写实枪械、血液或死亡镜头；机器人被击败后散成彩色零件。豆豆会跟随、自动放泡泡网，还能额外寄存 2 格物资；返航失败只保留普通物资，能量核心必须亲自带回。带回的物资进入回收图鉴，重复带回可累计。开源代码 + 原创 low-poly 美术与合成音频，无广告、无内购、无抽卡、无网络请求。",
      "highlights": [
        "72×52 米 2.5D 斜俯视地图，上下左右自由探索",
        "8 把原创科幻枪械，任选 2 把 + 2 个模块",
        "核心惊动回收巨像；稀有物资与回收图鉴",
        "小地图返航连线 + 核心房双路线；核心必须亲自带回"
      ],
      "shots": [
        "assets/shots/puffport-1.jpg",
        "assets/shots/puffport-2.jpg",
        "assets/shots/puffport-3.jpg"
      ],
      "release": {
        "version": "0.9.6",
        "date": "2027-01-02",
        "at": "2027-01-02T14:24:33Z",
        "size": "26.9 MB",
        "platform": "Android",
        "download": "https://github.com/sctale/Puffport/releases/download/v0.9.6/Puffport-v0.9.6.apk",
        "page": "https://github.com/sctale/Puffport/releases/tag/v0.9.6",
        "notes": [
          "榴弹发射器按有效射程引爆（14 m，装瞄具后 19.6 m）；精英掉落接入 elite_ammo_mult，盾牌转向与射手/飞行器数值迁入 tuning.json，extract_hold 兜底统一 2.0。",
          "full_haul 徽章按带回总格数 ≥ 8 判定（“满载 8 格”）；准备页配装改动写入存档并在重载后保留；改装与工具弹层接入模态栈，系统返回先关弹层并停留准备页。",
          "“护盾泡”统一更名并修正结果页提示；HUD 按状态签名按需重绘，小地图静态层缓存，试射“返回准备”改为真实 Button；全量 21 项门禁通过。"
        ]
      },
      "repo": "https://github.com/sctale/Puffport"
    },

    {
      id: "taparena",
      category: "game",
      name: "萌兽峡谷",
      latin: "TapArena",
      tint: "#8FAE84",
      icon: "assets/icons/taparena.png",
      cover: "assets/covers/taparena.jpg",
      tagline:
        "给 6–12 岁孩子的森林推塔：3v3 单路或 5v5 三路，清兵线、拆塔、推水晶。",
      description:
        "粉彩方块像素风的推塔，支持局域网双人合作。40 位动物与神兽英雄任选其一进峡谷，清兵线、拆塔、推水晶；3v3 单路几分钟一局，5v5 三路带野区营地和九级成长。5v5 对局 90 秒上下河道会苏醒潮汐玄龟与烈焰锦鲤，击杀方全队拿 60 秒护盾回血或 +12% 伤害；峡谷巨兽每局随机站边帮一方推进，落后方击杀领先方英雄还有终结赏金，推掉任意一路塔后三路兵线都有叶灵助阵——被压着打也有翻盘手段。英雄、技能与美术全部自己制作，没有抽卡，也没有内购。",
      highlights: [
        "40 位自制像素动物与神兽英雄，每位一套技能",
        "3v3 单路与 5v5 三路双模式",
        "5v5 河道灵兽 90 秒苏醒，全队 60 秒增益",
        "不连接互联网；局域网双人合作、无广告、无内购",
      ],
      shots: ["assets/shots/taparena-1.jpg", "assets/shots/taparena-2.jpg"],
      release: {
        version: "5.9.10",
        date: "2027-01-02",
        at: "2027-01-02T12:03:13Z",
        size: "28.1 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/TapArena/releases/download/v5.9.10/TapArena-v5.9.10.apk",
        page: "https://github.com/sctale/TapArena/releases/tag/v5.9.10",
        notes: [
          "BOSS/河道灵兽配置预读：新增 20 项缓存成员，替换 step_river_boss / step_boss / 潮汐回血 / 炎爆等热路径的重复字典查询。",
          "修复 5.9.9 回归：_cache_cfg() 自赋值导致 sudden_death_structure_mul 误用 1.8，恢复为 rules 的 2.4；逐 tick 等价（30/60Hz，max-s=420）与 5.9.0 全等。",
          "玩法、数值、画质与网络协议（VER 11）不变；APK arm64-v8a，versionCode 148。",
        ],
      },
      repo: "https://github.com/sctale/TapArena",
    },

    {
      id: "spacefighter",
      category: "game",
      name: "太空战机",
      latin: "Space Fighter",
      tint: "#6C7CB8",
      icon: "assets/icons/spacefighter.png",
      cover: "assets/covers/spacefighter.jpg",
      tagline:
        "竖屏像素弹幕射击：10 个星区、4 架僚机、三线武器与多阶段 Boss。",
      description:
        "为竖屏手机做的单机弹幕射击。滑动走位，切换三条武器线，靠擦弹攒蓄能，在 Boss 的招式预告里找缝隙。十个星区各有独立天空，音轨随战况分层推进，通关后还能进无尽模式。",
      highlights: [
        "10 个星区通关线，另有无尽模式",
        "最多 4 架僚机自动开火，含点防御型",
        "擦弹得分与蓄能换线、共鸣系统",
        "10 台专属 Boss，22 种命名招式与三阶段",
      ],
      shots: ["assets/shots/spacefighter-1.jpg", "assets/shots/spacefighter-2.jpg"],
      release: {
        version: "1.15.2",
        date: "2027-01-01",
        at: "2027-01-01T12:22:01Z",
        size: "34.3 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/SpaceFighter-Godot/releases/download/v1.15.2/SpaceFighter-Godot-v1.15.2.apk",
        page: "https://github.com/sctale/SpaceFighter-Godot/releases/tag/v1.15.2",
        notes: [
          "星区通关结算对齐原版（时间/无伤/擦弹奖励乘难度倍率），擦弹与相位穿弹计分并计入星区统计；新纪录平局不再误显。",
          "设置保存改用隔离存档路径，自检/截图不再污染真实存档；补给箱满级反馈与命箱条件修正。",
          "FX 重开清空并在菜单/暂停/选卡冻结；碎片、尾焰改用顶点模板绘制，热路径缓存纹理键与颜色。",
        ],
      },
      repo: "https://github.com/sctale/SpaceFighter-Godot",
    },

    {
      id: "anti-motion-sickness",
      category: "tool",
      name: "防晕车助手",
      latin: "Anti Motion Sickness",
      tint: "#2F8F85",
      icon: "assets/icons/anti-motion-sickness.png",
      cover: "",
      tagline:
        "屏幕两侧的流动圆点，随车辆运动提示方向，缓解乘车看手机时的晕车。",
      description:
        "把 iOS 的车辆运动提示搬到 Android：系统级悬浮窗在屏幕左右两侧画两列圆点，随加速、刹车、转向流动，覆盖在任意 App 上也不拦截触摸。自动模式行车淡入、静止淡出，快捷设置里有独立磁贴。",
      highlights: [
        "左右两列点阵，随加速 / 刹车 / 转向移动",
        "悬浮窗覆盖任意 App，不拦截触摸",
        "自动模式：行车淡入、静止淡出",
        "快捷设置磁贴开关，偏好只存本机",
      ],
      shots: [],
      release: {
        version: "0.5.1",
        date: "2026-12-29",
        at: "2026-12-29T11:45:31Z",
        size: "65.4 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/anti-motion-sickness/releases/download/v0.5.1/anti-motion-sickness-v0.5.1.apk",
        page: "https://github.com/sctale/anti-motion-sickness/releases/tag/v0.5.1",
        notes: [
          "Android 13+ 主题图标修复：monochrome 层恢复透明通道，桌面主题图标不再变纯色块。",
          "改灵敏度后应用内预览立刻跟随；首启清单在权限完成后自动收起。",
          "退到后台暂停乘车检测（锁屏不再震），添加磁贴的弹窗名称与应用内统一。",
        ],
      },
      repo: "https://github.com/sctale/anti-motion-sickness",
    },

    {
      id: "tapledger",
      category: "tool",
      name: "一点账本",
      latin: "TapLedger",
      tint: "#7986CB",
      icon: "assets/icons/tapledger.png",
      cover: "",
      tagline: "3 秒记一笔的极简记账：大键盘、表情分类、周期记账与预算。",
      description:
        "主打零阻力的记账本：点分类、按数字、记一笔。支出收入一键切换，日期可以回选补记；月度预算、日历热力图、成员统计都在一个页面里。数据默认只存在本机，需要多人一起记时再开自托管的家庭同步。",
      highlights: [
        "大按键 + 触感反馈，3 秒记一笔",
        "周期记账、月度预算与待报销核销",
        "日历热力图，颜色与数字双通道",
        "数据本地 SQLite，家庭同步可选自托管",
      ],
      shots: [],
      release: {
        version: "0.12.11",
        date: "2027-01-02",
        at: "2027-01-02T01:15:50Z",
        size: "78.5 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/TapLedger/releases/download/v0.12.11/TapLedger-v0.12.11.apk",
        page: "https://github.com/sctale/TapLedger/releases/tag/v0.12.11",
        notes: [
          "同步状态可观测：同步页显示待上传条数与上次同步结果/失败原因，明细页支持下拉同步刷新。",
          "首次全量推送按每表 200 条分批上传；修复无主周期规则认领、墓碑清理与事务隔离问题。",
          "Android 正式包关闭 allowBackup 并移除 SYSTEM_ALERT_WINDOW；服务端版本提示升至 0.5.12。",
        ],
      },
      repo: "https://github.com/sctale/TapLedger",
    },

    {
      id: "tapmood",
      category: "tool",
      name: "一点心情",
      latin: "TapMood",
      tint: "#D08A6E",
      icon: "assets/icons/tapmood.png",
      cover: "",
      tagline: "3 秒完成心情打卡，桌面小组件与日历热力图帮你看情绪规律。",
      description:
        "每天一次，点一下就好。好 / 中 / 差三档，桌面小组件不打开 App 也能记；周、月、年三种日历与情绪热力图，配占比饼图和趋势柱图。所有数据本地存储，备份可以完整导出再恢复。",
      highlights: [
        "三档心情打卡，支持桌面小组件",
        "周 / 月 / 年日历与情绪热力图",
        "每日提醒与周期对比分析",
        "JSON 备份可直存系统下载目录",
      ],
      shots: [],
      release: {
        version: "0.4.5",
        date: "2026-09-13",
        at: "2026-09-13T12:15:05Z",
        size: "88.4 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/TapMood/releases/download/v0.4.5/TapMood-v0.4.5.apk",
        page: "https://github.com/sctale/TapMood/releases/tag/v0.4.5",
        notes: [
          "「保存到手机」改用系统 MediaStore 直调，备份可直接写进系统下载目录。",
          "备份文件名时间戳精确到秒，同一天多次导出不再互相覆盖。",
        ],
      },
      repo: "https://github.com/sctale/TapMood",
    },

    {
      id: "ha-companion",
      category: "tool",
      name: "HA Companion",
      latin: "Home Assistant",
      tint: "#5FA8D3",
      icon: "assets/icons/ha-companion.png",
      cover: "",
      tagline: "不依赖 Google 服务的 Home Assistant 客户端，无 GMS 也能正常定位上报。",
      description:
        "给没有 Google Play 服务的国产 ROM 用的 Home Assistant 安卓客户端。不链接 FCM，后台定位改用系统 LocationManager 自己实现；区域进出按每次定位计算，单次精确定位在需要时短暂拉满 GPS。通知走 App 自己维持的持久连接。包名独立，可与官方客户端并存安装；源码公开、本地构建。",
      highlights: [
        "独立包名，可与官方客户端并存安装",
        "系统 LocationManager 定位：后台位置 / 区域进出 / 单次精确",
        "WebSocket 持久连接收通知，不链接 FCM",
        "省电复查：定位门控、区域缓存、退避重连，含 15 分钟位置兜底",
      ],
      shots: [],
      release: {
        version: "0.1.11",
        date: "2026-12-23",
        at: "2026-12-23T11:27:01Z",
        size: "45.8 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/Home-Assistant-Companion-for-Android/releases/download/v0.1.11/HA-APP-v0.1.11.apk",
        page: "https://github.com/sctale/Home-Assistant-Companion-for-Android/releases/tag/v0.1.11",
        notes: [
          "「查看完整的更改日志」改指本仓库 Releases（带 v 前缀的 tag），不再跳原版 home-assistant/android。",
          "连接错误页的 GitHub 反馈链接与日志里的 bug 报告地址也一并指回本仓库。",
        ],
      },
      repo: "https://github.com/sctale/Home-Assistant-Companion-for-Android",
    },
    {
      id: "dsh-go",
      category: "tool",
      name: "DSH Go",
      latin: "社区分支",
      tint: "#9FB6EC",
      icon: "assets/icons/dsh-go.png",
      cover: "assets/covers/dsh-go.jpg",
      tagline: "手机跑 DeepSeek Harness；2.6.0 内嵌 TinyASR 离线中文语音输入",
      description:
        "基于 DeepSeek Harness 的社区安卓客户端（fork 自 ccch1mneyyy/dsh-Go v2.3.3，AGPL-3.0），内置 DSH 0.3.0-rc.2 本机引擎与 arm64 runtime；只保留内置 DSH 引擎，支持连远程主机，不提供外部 Agent 切换，并关闭应用内更新。2.4.x–2.5.1 主要优化：默认精简与懒构建、S25 高刷优化、Edge TTS 晓晓默认朗读与自动朗读、/find 查找、语音通话防自打断、Qoder 风格语音输入、fork 默认行为与残留清理、语音润色加固、应用选择器懒加载。2.5.2 按 pstack 对抗审核修复 26 项：GuestFs symlink/junction 越界与 LinksPlugin 私有 content 校验；分享脱敏补 Cookie/Set-Cookie/非 Bearer Authorization、思考去图与小图剥 EXIF/PNG 元数据；通话回声快照、非 DeepSeek 朗读走流式 Markdown 清理、打断残留/听写自动朗读/静音/插话实时下发；/find 与轨迹面板流式不重扫重建、外部 inbox pending 不拉回底部、冷启动刷新率先读偏好；添加应用走高风险确认并保留应用名、fork 检查更新到 Releases、构建通道保留、设置搜索过滤与分享链接指向 fork。APK 为 debug 签名，与 2.4.0–2.5.1 同证书可覆盖升级。2.5.3 选择性移植上游 2.4.0 的移动端本机引擎重启修复（8d197d8a9：长任务/安装/切回前台不再重启引擎，补齐后台恢复、连接判定与 mux 测试），不整包合并上游 2.4.0；debug 签名与 2.4.0–2.5.2 同证书可覆盖升级。2.6.0 内嵌 TinyASR（Apache-2.0，dkaraush/tinyasr commit 82df8aa，库与模型格式 v10），交叉编译 arm64-v8a/x86_64 原生库并随包内嵌中文模型 zh（zh-Hans/zh-Hant）、Silero VAD 与分段模型（gzip 共约 39.9 MB，首次使用离线解压到应用私有目录），不下载模型、不依赖本机引擎/PRoot 或系统 SpeechRecognizer；设置 › 语音新增 TinyASR（内置）模式，自动模式有 DeepSeek 云端凭据时仍先云端、否则优先 TinyASR，录音流式显示 partial、停止后以全上下文结果写入输入框并走润色与统计，120 秒上限/取消/错误均已处理；debug 签名与 2.4.0–2.5.3 同证书可覆盖升级。",
      highlights: [
        "基于 ccch1mneyyy/dsh-Go 2.3.3 源码的社区分支（当前 2.6.0，AGPL-3.0），只保留内置 DSH 引擎 + arm64 runtime；2.6.0 内嵌 TinyASR 离线中文语音输入（Apache-2.0，模型随包不走引擎/系统识别）",
        "安全加固：GuestFs 拒绝越界 symlink/junction，LinksPlugin 拒绝 file: 与自家 content:；分享脱敏补 Cookie 与非 Bearer Authorization，思考去图，小图剥离 EXIF/PNG 文本",
        "语音与性能：2.6.0 内嵌 TinyASR 离线中文语音输入（gzip 约 39.9 MB 模型随 APK、首次离线解压，不依赖引擎或系统识别）；通话防自打断/回声与打断残留修复、非 DeepSeek 语音安全清理 Markdown；/find 与轨迹面板流式增量不重扫，外部 inbox pending 不拉回底部，冷启动按已存刷新率",
        "Android/fork 细节：应用规则高风险确认、picker 应用名合并、设置搜索过滤、fork 检查更新与分享链接；门禁 analyze No issues，fork 核心 541 + 上游模式 327 项通过",
      ],
      shots: [
        "assets/shots/dsh-go-1.jpg",
        "assets/shots/dsh-go-2.jpg",
        "assets/shots/dsh-go-3.jpg",
      ],
      release: {
        version: "2.6.0",
        date: "2027-01-02",
        at: "2027-01-02T06:13:40Z",
        size: "313.5 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/dsh-Go/releases/download/v2.6.0/dsh-go-v2.6.0-arm64.apk",
        page: "https://github.com/sctale/dsh-Go/releases/tag/v2.6.0",
        notes: [
          "内嵌 TinyASR（Apache-2.0，commit 82df8aa，库/模型格式 v10）并交叉编译 arm64-v8a/x86_64 原生库；中文模型 zh（zh-Hans/zh-Hant）、Silero VAD 与分段模型（gzip 约 39.9 MB）随 APK 内嵌，首次使用离线解压，不下载模型、不依赖本机引擎/PRoot 或系统识别。",
          "设置 › 语音新增「TinyASR（内置）」模式；自动模式有 DeepSeek 云端凭据时仍先云端、否则优先 TinyASR；录音流式显示 partial，停止后以全上下文结果写入输入框并走润色/统计；120 秒上限、取消、错误均已处理；不整包合并上游。",
          "门禁 analyze No issues，fork 核心 541 + 上游模式 327 项通过；x86_64 模拟器原生静音探针通过；APK 2.6.0（versionCode 101021401，313.5 MB，SHA-256 041521f2…045d）debug 签名同证书可覆盖升级；真机准确率/延迟/内存未运行。",
        ],
      },
      repo: "https://github.com/sctale/dsh-Go",
    },
    {
      id: "tapscanner",
      category: "tool",
      name: "扫描一下",
      latin: "TapScanner",
      tint: "#A8B6E8",
      icon: "assets/icons/tapscanner.png",
      cover: "assets/covers/tapscanner.jpg",
      tagline: "拍一下就是干净扫描件：自动切边、拉正、提白，离线识字还能搜。",
      description:
        "离线优先的文档扫描：拍完自动找纸边、透视拉正、弯边拉直、摊平阴影提白，多页存成一份文档导出 PDF / JPG。0.3.0 起内置端侧文字识别（ML Kit 中文，模型在包里、不联网），扫完的文字能选中复制、分享，也能在文档列表里搜到标题和内容。没有账号、没有网络请求、没有广告，图片和记录都在应用目录里，卸载即清空。",
      highlights: [
        "自动切边 + 透视矫正 + 弯边拉直 + 阴影摊平，五档滤镜随时换",
        "端侧离线 OCR：详情页查看 / 复制 / 分享文字，列表搜标题和页内文字",
        "保存后仍可改：拖四角重裁、旋正、换档、重识别，原图永远保留",
        "PDF 直传 JPEG 零重编码；无账号、无网络、无统计",
      ],
      shots: [
        "assets/shots/tapscanner-1.jpg",
        "assets/shots/tapscanner-2.jpg",
        "assets/shots/tapscanner-3.jpg",
      ],
      release: {
        version: "0.4.0",
        date: "2026-12-29",
        at: "2026-12-29T13:07:11Z",
        size: "76.1 MB",
        platform: "Android",
        download: "https://github.com/sctale/TapScanner/releases/download/v0.4.0/TapScanner-v0.4.0.apk",
        page: "https://github.com/sctale/TapScanner/releases/tag/v0.4.0",
        notes: [
          "按扫描全能王的运行机制重排主链路：拍完自动进四角确认，确定后进效果页，底部五档缩略图点一下就换档。",
          "效果页档位缩略图是当前页的真预览（480px，逐档出图）；确定时没动四角就不再重跑。",
          "承接 0.3.1：纸面中性白（白平衡 + 白点 255）、裁到纸边、增强档不再灰底。",
        ],
      },
      repo: "https://github.com/sctale/TapScanner",
    },
    // TapDesk（2026-12-29 新增）
    {
      id: "tapdesk",
      category: "tool",
      name: "TapDesk 远控",
      latin: "TapDesk",
      tint: "#7FB2F0",
      icon: "assets/icons/tapdesk.png",
      cover: "",
      tagline: "RustDesk 1.5.1 的只主控端分支：手机连自家电脑，常驻电源与锁定。",
      description:
        "基于 RustDesk 1.5.1 的 Android 主控端 fork（AGPLv3）：只用来从手机连自己家的电脑，不能接收别人的连接，电脑端照旧装官方 RustDesk。界面按自用场景收过一轮——设置只留 服务器 / 语言 / 主题 / 保持屏幕常亮 / 显示设置 + 关于，首页只留最近列表，设备卡片菜单是 连接 / 重命名 / 忘记已存密码 / 移除；底部栏六格等分，常驻电源（插入 Ctrl+Alt+Del 打开 Windows 安全屏幕）与锁定。服务器地址不写进仓库，在 App 内手填自建 rustdesk-server。",
      highlights: [
        "只主控端（conn-type=outgoing）：清单只留 3 条权限，不能接受连接",
        "底部栏 6 格等分：键盘 / 手势 / 电源 / 锁定 / 更多 / 收起，电源 = 插 Ctrl+Alt+Del",
        "界面瘦身：设置页 5 行（服务器 / 语言 / 主题 / 屏幕常亮 / 显示设置）+ 关于，首页只留最近",
        "自建服务器在 App 内手填；APK 由 GitHub Actions 构建、带 release 签名",
      ],
      shots: [],
      release: {
        version: "0.2.5",
        date: "2026-12-30",
        at: "2026-12-30T11:35:55Z",
        size: "29.2 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/tapdesk-client/releases/download/v0.2.5/TapDesk-v0.2.5.apk",
        page: "https://github.com/sctale/tapdesk-client/releases/tag/v0.2.5",
        notes: [
          "多选栏的「添加到收藏」随收藏页签下线：kTapDeskLite 关掉收藏后，首页长按多选不再出现星标按钮（不会写进看不到的列表）。",
          "发布脚本修正：release.py --dry-run 不再在 GBK 终端崩溃，CHANGELOG 分段不再被正文里的 ## 行截断，发布前校验自适应图标的 monochrome 层；lock 的 vector_math 对齐为直接依赖。",
          "文档事实修正：README 补上设置页的显示设置分区、RECORD_AUDIO 删除版本改为 0.1.6；自适应图标仍为透明前景 + 深蓝底 + monochrome 层。",
        ],
      },
      repo: "https://github.com/sctale/tapdesk-client",
    },
    // OpenCode Mobile（2027-01-02 新增）
    {
      id: "opencode-mobile",
      category: "tool",
      name: "OpenCode Mobile",
      latin: "社区分支",
      tint: "#7C8B99",
      icon: "assets/icons/opencode-mobile.png",
      cover: "",
      tagline: "OpenCode 的安卓社区分支：离线听写换 tinyasr 内置模型。",
      description:
        "OpenCode 的手机客户端社区分支（fork 自 anomalyco/opencode-mobile dev 4477817b，MIT）：手机连电脑上的 OpenCode，随时看进度、回消息、批准请求。0.9.24 起 Android 本地按住说话改用内置 tinyasr 离线引擎（Apache-2.0，INT4 Zipformer），自带简繁中文与英/俄/乌模型，不再依赖系统语音服务或 Google 语音；其它语言回退系统识别。实时上屏，松手后全上下文二遍精校。0.9.25 修复会话打开时旧历史显示不全：首屏内容不足一屏时自动逐页补齐更早历史。APK 为独立 release 签名（R8 优化构建），与官方商店版不同，已装官方版需先卸载。iOS 端未改动。0.9.26 起实施连接电脑端加速：回前台保留已选地址、首屏与回前台请求去掉固定防抖、持久化上次可用地址、局域网/Tailscale 直连优先竞速，问题报告附最近 5 轮连接时间线。",
      highlights: [
        "Android 本地听写改用 tinyasr 离线引擎：内置简繁中文 + 英/俄/乌模型，不依赖系统 SpeechRecognizer 与 Google 语音",
        "按住说话实时上屏，松手后全上下文二遍精校（tinypar，超时 30 秒）；模型进程内复用，首次听写解压到应用私有目录",
        "会话首屏内容不足一屏（长工具调用被折叠成几行）时自动逐页拉取更早历史，直到可滚动或到会话开头；手动上翻与窗口收敛不变",
        "0.9.26 连接加速（回前台保留地址、记住上次可用地址、直连优先竞速、去首屏防抖、连接时间线）；3 ABI（arm64/x86_64 16 KB 页对齐）、R8 release、Android 13+",
      ],
      shots: [],
      release: {
        version: "0.9.26",
        date: "2027-01-02",
        at: "2027-01-02T15:32:02Z",
        size: "144.2 MB",
        platform: "Android",
        download:
          "https://github.com/sctale/opencode-mobile/releases/download/v0.9.26/opencode-mobile-v0.9.26.apk",
        page: "https://github.com/sctale/opencode-mobile/releases/tag/v0.9.26",
        notes: [
          "连接电脑端加速：回前台不再无条件忘掉已选地址（只重置连接池），冷启动优先用上次回答的地址；直连地址与配对地址同时竞速，中继等待从 1.5s 降到 500ms；首屏/回前台快照与注意力刷新不再白等 250ms/150ms 防抖。",
          "新增连接时间线：最近 5 轮回前台/竞速/快照耗时写入 AppLog.perf 并附在连接错误问题报告末尾（仅步骤名与毫秒数，不含地址、token 或文本）。",
          "延续内置 tinyasr 离线听写与会话历史自动补页；独立 release 签名（与官方版不可覆盖，已装 v0.9.25 可直接升级）；versionCode 90026。",
        ],
      },
      repo: "https://github.com/sctale/opencode-mobile",
    },
  ],
};
