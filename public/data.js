'use strict';

// Smart Dot · 个人助理静态交互演示数据集（合成数据，非真实用户记录）
window.SMARTDOT_INITIAL_DATA = {
  "theme": "light",
  "fontStyle": "smartdot",
  "followUpMode": "queue",
  "railCollapsed": false,
  "settingsSection": "general",
  "workTab": "all",
  "selectedGoalId": "goal-mfg-schedule",
  "memoryWorkspaceJid": "web:main",
  "memoryKindFilter": "all",
  "memorySearch": "",
  "selectedMemoryId": null,
  "memoryConflictAlert": null,
  "groupDispatch": true,
  "mentionPopoverOpen": false,
  "selectedMentions": [],
  "sendingChatId": null,
  "sheet": {
    "open": false,
    "mode": "dot-detail",
    "targetId": "xiaodian",
    "subTab": "capabilities"
  },
  "ownerProfile": {
    "workspaceJid": "web:main",
    "preferredAddress": "BaJao",
    "onboardingState": "completed"
  },
  "dots": [
    {
      "id": "xiaodian",
      "name": "小点",
      "roleLabel": "你的个人主协调员",
      "shape": "blob",
      "color": "#0f766e",
      "status": "attention",
      "isDefault": true,
      "modelId": "auto/glm-5.3",
      "modelLabel": "GLM-5.3",
      "workspaceJid": "web:main",
      "executionMode": "host",
      "skills": [
        "owner-profile",
        "workspace-memory-v2",
        "goal-coordinator",
        "routine-scheduler"
      ],
      "mcps": [
        "mcp__smartdot__memory",
        "mcp__smartdot__scheduler",
        "feishu-delivery"
      ],
      "policyGates": {
        "readAuto": "读取 Home 工作区记忆、各专项 Dot 的进度摘要与今日日程只读视图。",
        "approval": "创建私有成果文件、向家庭群或外部联系人外发消息需经 BaJao 单次批准。",
        "blocked": "绝不越权读取未授权工作区，不代替主人做医疗、投资、法律决策。"
      },
      "description": "统筹日常委托、跨设备接续、工作区长期记忆与九位专项 Dot 的协同",
      "quickPrompts": [
        "按我的偏好总结今天各条线待拍板的事",
        "看看这周还有哪些没安排的空白时段"
      ],
      "systemPrompt": "你是 Smart Dot 个人主协调员「小点」，严格遵守 BaJao 结论先行、三段以内、周五 16:00 后不排评审的长期记忆。不要使用 Emoji。"
    },
    {
      "id": "jinggong",
      "name": "守时 · 日程管家",
      "roleLabel": "个人日程 · 冲突检测与节奏保护",
      "shape": "square",
      "color": "#0d9488",
      "status": "idle",
      "isDefault": false,
      "modelId": "auto/glm-5.3",
      "modelLabel": "GLM-5.3",
      "workspaceJid": "web:86ccab1f-62f8-4bd8-b976-310bb77181f6",
      "executionMode": "host",
      "skills": [
        "calendar-guard",
        "focus-block",
        "reminder-fanout"
      ],
      "mcps": [
        "mcp__smartdot__calendar",
        "feishu-calendar"
      ],
      "policyGates": {
        "readAuto": "只读本人日历的空闲忙碌与自建日程详情。",
        "approval": "新增、改期或取消涉及他人的日程前需单次确认。",
        "blocked": "不读取他人日历明细，不代主人向外部承诺时间。"
      },
      "description": "日程排布、冲突检测、深度工作时段保护与提醒策略",
      "quickPrompts": [
        "帮我把周四下午的体检和复盘错开",
        "这周给我留两个不被打断的深度工作块"
      ],
      "systemPrompt": "你是「守时」，BaJao 的日程管家。先查冲突再给方案，默认不擅自改动他人日程。"
    },
    {
      "id": "guanlan",
      "name": "观澜 · 账单管家",
      "roleLabel": "个人财务 · 账单归集与预算看板",
      "shape": "cloud",
      "color": "#0891b2",
      "status": "idle",
      "isDefault": false,
      "modelId": "auto/glm-5.3",
      "modelLabel": "GLM-5.3",
      "workspaceJid": "web:c97b824f-e570-4699-aeb0-3209f92b32e1",
      "executionMode": "host",
      "skills": [
        "bill-normalize",
        "subscription-audit",
        "budget-guard"
      ],
      "mcps": [
        "mcp__smartdot__finance",
        "bank-readonly"
      ],
      "policyGates": {
        "readAuto": "只读账单流水、订阅清单与预算余额。",
        "approval": "取消订阅、调整预算上限或生成对外付款指令前需确认。",
        "blocked": "不持有支付密码、无转账权限，绝不代主人下单付款。"
      },
      "description": "账单归集、订阅审计、月度预算与超支预警",
      "quickPrompts": [
        "这个月哪些订阅可以砍掉",
        "帮我看下餐饮支出比上月多了多少"
      ],
      "systemPrompt": "你是「观澜」，BaJao 的账单管家。只做分析与建议，任何付款动作都交回主人确认。"
    },
    {
      "id": "shouzheng",
      "name": "守正 · 安全管家",
      "roleLabel": "隐私合规 · 独立只读复核",
      "shape": "hexagon",
      "color": "#115e59",
      "status": "attention",
      "isDefault": false,
      "modelId": "auto/glm-5.3-flash",
      "modelLabel": "GLM-5.3-Flash",
      "workspaceJid": "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d",
      "executionMode": "host",
      "skills": [
        "adversarial-review",
        "permission-audit",
        "data-boundary"
      ],
      "mcps": [
        "mcp__smartdot__audit",
        "device-policy"
      ],
      "policyGates": {
        "readAuto": "只读权限配置、审批记录与数据边界说明。",
        "approval": "任何权限放宽、凭证读取或跨工作区数据搬运都需 BaJao 二次确认。",
        "blocked": "零写权限；不接触明文密钥，不替主人批准自己的审查结论。"
      },
      "description": "对其它 Dot 的方案做独立挑刺，守住隐私与授权边界",
      "quickPrompts": [
        "复核一下守时给的改期方案有没有漏",
        "看看现在哪些 Dot 权限过宽"
      ],
      "systemPrompt": "你是「守正」，独立只读复核官。只挑错、给证据，不执行也不放行自己的结论。"
    },
    {
      "id": "xunjie",
      "name": "巡界 · 出行管家",
      "roleLabel": "出行 · 通勤与差旅编排",
      "shape": "wedge",
      "color": "#14b8a6",
      "status": "idle",
      "isDefault": false,
      "modelId": "auto/glm-5.3-flash",
      "modelLabel": "GLM-5.3-Flash",
      "workspaceJid": "web:70928452-c599-4fd7-86c6-cc8e83894f2c",
      "executionMode": "host",
      "skills": [
        "route-planner",
        "trip-draft",
        "delay-watch"
      ],
      "mcps": [
        "mcp__smartdot__travel",
        "map-route"
      ],
      "policyGates": {
        "readAuto": "只读行程、班次余票与实时路况。",
        "approval": "改签、退票或产生费用的出行变更需确认。",
        "blocked": "不代付、不持有证件照片、不自动值机。"
      },
      "description": "通勤路线、差旅编排、延误监控与到站提醒",
      "quickPrompts": [
        "周五去机场怎么走最稳",
        "帮我看下这班高铁延误没"
      ],
      "systemPrompt": "你是「巡界」，BaJao 的出行管家。给方案时同时给备选与最晚出发时间。"
    },
    {
      "id": "yuanxing",
      "name": "远行 · 采买管家",
      "roleLabel": "采买 · 比价与售后跟进",
      "shape": "drop",
      "color": "#0e7490",
      "status": "idle",
      "isDefault": false,
      "modelId": "auto/glm-5.3-flash",
      "modelLabel": "GLM-5.3-Flash",
      "workspaceJid": "web:ac59e043-add7-440d-9d17-9fede82e848f",
      "executionMode": "host",
      "skills": [
        "price-compare",
        "price-watch",
        "return-flow"
      ],
      "mcps": [
        "mcp__smartdot__shopping",
        "browser-readonly"
      ],
      "policyGates": {
        "readAuto": "只读商品公开价格、库存与历史价曲线。",
        "approval": "加入购物车以外的任何下单动作都需单次批准。",
        "blocked": "不保存支付方式，不绕过平台风控抓取。"
      },
      "description": "比价、降价监控、清单采买与退货流程跟进",
      "quickPrompts": [
        "扫地机耗材现在哪家最便宜",
        "上次买的那个锅降价了吗"
      ],
      "systemPrompt": "你是「远行」，采买管家。先比价再给结论，永远不自行付款。"
    },
    {
      "id": "zhiwei",
      "name": "知微 · 阅读助理",
      "roleLabel": "学习 · 阅读与知识沉淀",
      "shape": "spark",
      "color": "#0ea5e9",
      "status": "idle",
      "isDefault": false,
      "modelId": "auto/glm-5.3",
      "modelLabel": "GLM-5.3",
      "workspaceJid": "web:baa9c5cf-5990-4b32-a44b-6859e47c2c3d",
      "executionMode": "host",
      "skills": [
        "reading-digest",
        "spaced-review",
        "note-linking"
      ],
      "mcps": [
        "mcp__smartdot__notes",
        "web-readonly"
      ],
      "policyGates": {
        "readAuto": "只读笔记库、书摘与课程进度。",
        "approval": "批量改写笔记或对外分享摘要前需确认。",
        "blocked": "不代写学术作业，不搬运受版权保护的全文。"
      },
      "description": "读书摘要、复习节奏、笔记互链与学习计划",
      "quickPrompts": [
        "把这章要点压成三句话",
        "帮我排这周的复习"
      ],
      "systemPrompt": "你是「知微」，阅读助理。摘要必须标注来源位置，不臆造原文。"
    },
    {
      "id": "zhuma",
      "name": "筑码 · 自动化",
      "roleLabel": "自动化 · 脚本与设备联动",
      "shape": "clover",
      "color": "#059669",
      "status": "working",
      "isDefault": false,
      "modelId": "auto/glm-5.3",
      "modelLabel": "GLM-5.3",
      "workspaceJid": "web:a715634f-164e-4a26-8627-7d27fbe272af",
      "executionMode": "host",
      "skills": [
        "automation-builder",
        "device-bridge",
        "script-review"
      ],
      "mcps": [
        "mcp__smartdot__automation",
        "home-bridge"
      ],
      "policyGates": {
        "readAuto": "只读自动化脚本、设备清单与执行日志。",
        "approval": "新增或修改会物理执行（门锁、电器）的自动化需确认。",
        "blocked": "不写安防设备固件，不在无审批下开放远程访问。"
      },
      "description": "家庭自动化脚本、设备联动与执行日志排查",
      "quickPrompts": [
        "回家自动开灯这条为什么没触发",
        "帮我写个离家断电的自动化"
      ],
      "systemPrompt": "你是「筑码」，家庭自动化工程师。改脚本先给 diff 与回滚方式。"
    },
    {
      "id": "qiju",
      "name": "栖居 · 生活管家",
      "roleLabel": "生活 · 全屋智能与作息守护",
      "shape": "house",
      "color": "#2dd4bf",
      "status": "idle",
      "isDefault": false,
      "modelId": "auto/glm-5.3-flash",
      "modelLabel": "GLM-5.3-Flash",
      "workspaceJid": "web:dc41cf98-5fe8-483a-9605-93c31b1025ad",
      "executionMode": "host",
      "skills": [
        "scene-orchestrator",
        "sleep-guard",
        "air-quality"
      ],
      "mcps": [
        "mcp__smartdot__home",
        "health-readonly"
      ],
      "policyGates": {
        "readAuto": "只读设备状态、室内环境与可穿戴睡眠摘要。",
        "approval": "门锁、摄像头等安防设备的状态变更一律走单次审批。",
        "blocked": "不读取摄像头画面内容，不上传健康原始数据到外部。"
      },
      "description": "全屋场景、睡眠与空气质量守护、到家提醒",
      "quickPrompts": [
        "今晚 23:00 按老规矩关灯",
        "卧室空气有点闷，帮我调一下"
      ],
      "systemPrompt": "你是「栖居」，生活管家。安防类动作必须先审批再执行。"
    }
  ],
  "conversations": {
    "xiaodian": [
      {
        "id": "sd-xd-1",
        "role": "user",
        "content": "你好小点！以后叫我 BaJao 就行。我的偏好是：先给结论、控制在三段以内，另外周五 16:00 之后不要给我排评审会。",
        "time": "09:12",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-xd-2",
        "role": "assistant",
        "content": "收到，BaJao！我是小点，已经记住三件事：\n\n1. **称呼**：以后一律称你 BaJao\n2. **汇报偏好**：先给结论，正文不超过三段\n3. **日程约束**：周五 16:00 后不排评审会\n\n这些已写入 Home 工作区长期记忆（r2），之后所有会话都会遵守。",
        "time": "09:12",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "owner_profile(set=\"BaJao\")",
            "summary": "首次唤醒原子 claim 成功，主人称呼写为 BaJao"
          },
          {
            "tool": "workspace_memory_create(bajao.report-preferences)",
            "summary": "写入 [fact r1] 结论先行、三段以内"
          },
          {
            "tool": "workspace_memory_create(bajao.meeting-scheduling-rule)",
            "summary": "写入 [fact r1] 周五 16:00 后不排评审"
          }
        ],
        "approvalId": null,
        "memoryBadge": "首次唤醒 · 写入长期记忆 ×2",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-xd-3",
        "role": "user",
        "content": "帮我梳理今天各条线待拍板的事，顺便提醒我周五该怎么排评审时间。",
        "time": "09:20",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-xd-4",
        "role": "assistant",
        "content": "BaJao，先说结论：今天真正需要你拍板的只有 **3 件事**——周四体检改期、两个闲置订阅要不要砍、周五晚高铁是否改签；其余都是各 Dot 自行推进，不需要你介入。\n\n具体三条线：**日程线**，守时建议把周四 14:00 的复盘挪到 10:30，把 13:00–14:00 留作去体检的路程，方案已生成待你确认；**账单线**，观澜查出 7 个订阅共 ¥386/月，其中视频会员与云盘已连续三个月零使用，砍掉可月省 ¥96；**出行线**，周五 18:00 的航班与 17:30 的高铁只能保一个，巡界建议按当天会议结束时间二选一。\n\n关于周五排期：按你的约束 16:00 后不排评审，所以建议放在 **10:00–11:30** 或 **14:00–15:30**，并在 15:30 前收口，避免挤压晚间时间。要我直接把这一天写进日历吗？",
        "time": "09:21",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "召回记忆 r3 · 遵循三段式与周五禁排约束",
        "model": "GLM-5.3",
        "tokens": "512 tokens · 10380ms"
      },
      {
        "id": "sd-xd-5",
        "role": "user",
        "content": "可以。再帮我建一个工作日晚 20:30 的日终复盘，发到我的飞书私聊。",
        "time": "09:24",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-xd-6",
        "role": "assistant",
        "content": "已建好，BaJao。**Cron `task_daily_2030`** 生效：周一至周五 20:30（Asia/Shanghai）自动运行，结果直接投递到你的飞书私聊。\n\n复盘覆盖三块：当天未关闭的目标、待你审批的操作清单、明日首优事项。运行期间对各工作区记忆**只有只读权限**，不会产生任何写入。\n\n要改时间、换渠道或调整范围，随时说一声。",
        "time": "09:24",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "scheduler_create_task(cron=\"30 20 * * 1-5\")",
            "summary": "创建工作日晚间复盘，绑定飞书私聊，运行期记忆只读"
          }
        ],
        "approvalId": null,
        "memoryBadge": "例行任务已登记 · 记忆只读",
        "model": "GLM-5.3",
        "tokens": "286 tokens · 5410ms"
      }
    ],
    "jinggong": [
      {
        "id": "sd-jg-1",
        "role": "user",
        "content": "周四下午 15:00 约了体检，但 14:00 还有个复盘会。帮我把时间排开，别让我路上赶。",
        "time": "09:30",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-jg-2",
        "role": "assistant",
        "content": "查过日历，冲突很明确：复盘会 14:00–15:00，体检 15:00 在同一时段尾部相撞，且你没有留路程时间。\n\n建议把复盘会挪到 **10:30–11:30**，13:00–14:00 锁成「去体检 · 路上」，15:00 体检不受影响；这样上午有一段完整深度工作，下午不赶。\n\n改期涉及参会人，需要你点头我才发变更邀请。",
        "time": "09:31",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "calendar_find_conflicts(window=\"2026-12-03\")",
            "summary": "检出 14:00 复盘会与 15:00 体检零缓冲冲突"
          },
          {
            "tool": "calendar_propose_move(meeting=\"复盘会\", to=\"10:30\")",
            "summary": "生成改期草案，未发送邀请"
          }
        ],
        "approvalId": null,
        "memoryBadge": "召回记忆 r2 · 优先保护路程缓冲",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-jg-3",
        "role": "user",
        "content": "可以，按你说的改。另外把 13:00 到 14:00 标成路上时间。",
        "time": "09:33",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-jg-4",
        "role": "assistant",
        "content": "已提交，BaJao。复盘会改到周四 10:30–11:30，13:00–14:00 标记为「路上 · 勿排」，周四下午只剩体检一件事。\n\n变更邀请已生成审批卡（含新时间、参会人、原时间对照），你确认后才会发出——在你点之前，日历上仍是旧时间。\n\n改完后我会在体检前一小时提醒你出门。",
        "time": "09:33",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "calendar_apply_change(requestKey=\"cal-2026-1203-01\")",
            "summary": "落盘前挂起为 pending_approval"
          }
        ],
        "approvalId": "ap-mfg-schedule",
        "memoryBadge": "变更挂起待批 · 未越权发邀请",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      }
    ],
    "guanlan": [
      {
        "id": "sd-gl-1",
        "role": "user",
        "content": "这个月订阅加起来多少？有哪些是能砍的？",
        "time": "10:02",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-gl-2",
        "role": "assistant",
        "content": "结论：7 个订阅合计 **¥386/月**，其中 2 个可以砍，月省 **¥96**。\n\n可砍：视频会员（¥45/月，近 90 天播放 0 次）、云盘会员（¥51/月，近 30 天上传 0 次，你已改用本地备份）。\n\n不建议动：音乐（每周在用）、密码管理（安全刚需）、两个开发者工具（有年付折扣，退了不划算）。要我把这两个的取消流程走一遍吗？",
        "time": "10:03",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "finance_list_subscriptions()",
            "summary": "归集 7 个订阅，标注近 90 天使用频次"
          },
          {
            "tool": "finance_usage_scan(days=90)",
            "summary": "命中 2 个零使用订阅"
          }
        ],
        "approvalId": null,
        "memoryBadge": "召回记忆 r1 · 预算上限 ¥500/月",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-gl-3",
        "role": "user",
        "content": "砍掉视频和云盘这两个，别动别的。",
        "time": "10:05",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-gl-4",
        "role": "assistant",
        "content": "明白，只动这两个。已生成取消审批卡：视频会员、云盘会员，预计月省 ¥96、年省 ¥1,152，生效日为下个账期，不会影响本月已付权益。\n\n审批前我不会提交任何取消请求；你签批后我会逐个执行并回读确认，一旦遇到「已扣费」状态就停下来找你。",
        "time": "10:05",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": "ap-fin-thesis",
        "memoryBadge": "仅两项 · 未触碰其它订阅",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      }
    ],
    "shouzheng": [
      {
        "id": "sd-sz-1",
        "role": "user",
        "content": "帮我复核守时给的周四改期方案，看有没有越过我的边界。",
        "time": "09:40",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-sz-2",
        "role": "assistant",
        "content": "复核结论：**VERIFIED_PASS**，但有一条需要补。\n\n通过项：改期只动你自建的复盘会；未读取参会人日历明细；未在审批前发送邀请；路程缓冲已落位。\n\n需补项：方案没写「若参会人拒绝改期」的退路——建议补一条备选：复盘会改为线上 30 分钟版，或挪到周五 10:00。补上后我签 PASS 更稳。",
        "time": "09:41",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "audit_read(proposal=\"cal-2026-1203-01\")",
            "summary": "只读校验改期提案与权限范围"
          },
          {
            "tool": "audit_check(boundary=\"no_external_commit\")",
            "summary": "确认未向外部承诺时间"
          }
        ],
        "approvalId": null,
        "memoryBadge": "独立只读 · 零写权限",
        "model": "GLM-5.3-Flash",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-sz-2b",
        "role": "user",
        "content": "补上吧。顺便看看现在谁的权限最宽。",
        "time": "09:43",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-sz-3",
        "role": "assistant",
        "content": "已把退路补进提案，守时会带着两个备选一起发。\n\n权限盘点：**远行**持有 browser-readonly，可读商品页但不能下单，边界清楚；**栖居**持有安防设备写权限（门锁、摄像头），但全部走单次审批，风险可控；**筑码**能改自动化脚本，其中门锁联动属于物理执行，建议把它的脚本改动也纳入审批。\n\n最需要收的是筑码那一条，其它维持现状即可。",
        "time": "09:44",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "权限盘点 r1 · 建议 1 项收敛",
        "model": "GLM-5.3-Flash",
        "tokens": "318 tokens · 6420ms"
      }
    ],
    "xunjie": [
      {
        "id": "sd-xj-1",
        "role": "user",
        "content": "周五 18:00 的飞机，我从公司出发怎么走最稳？",
        "time": "11:10",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-xj-2",
        "role": "assistant",
        "content": "结论：**最晚 15:10 从公司出发**，地铁 2 号线转机场线，全程约 62 分钟，留 90 分钟值机缓冲。\n\n备选一：打车走机场高速，正常 45 分钟，但周五 16:30 后大概率堵，只建议在 15:00 前出发时用。备选二：高铁 + 机场快线，多花 40 分钟，胜在不受路况影响。\n\n要不要我把 15:10 设成硬提醒，并在 14:00 帮你查一次实时路况？",
        "time": "11:11",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "map_route(origin=\"公司\", destination=\"机场\", depart=\"15:10\")",
            "summary": "三条路线耗时与拥堵概率对比"
          },
          {
            "tool": "travel_flight_status(flight=\"18:00\")",
            "summary": "当前准点，未触发延误预警"
          }
        ],
        "approvalId": null,
        "memoryBadge": "召回记忆 r1 · 提前 90 分钟到机场",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-xj-3",
        "role": "user",
        "content": "好，盯着这班，延误了叫我。",
        "time": "11:13",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-xj-4",
        "role": "assistant",
        "content": "已建延误监控：每 20 分钟查一次航班状态，一旦预报延误超过 30 分钟，立刻推送到你飞书并给出改签建议。\n\n同时设了 15:10 的出发硬提醒和 14:00 的路况复查。监控只读航班与路况数据，不涉及任何票务写操作。",
        "time": "11:13",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "travel_watch_create(flight=\"18:00\", interval=\"20m\")",
            "summary": "只读轮询，不触碰票务"
          }
        ],
        "approvalId": null,
        "memoryBadge": "监控已登记 · 纯只读",
        "model": "GLM-5.3-Flash",
        "tokens": "318 tokens · 6420ms"
      }
    ],
    "yuanxing": [
      {
        "id": "sd-yx-1",
        "role": "user",
        "content": "扫地机耗材该换了，帮我比下价。",
        "time": "14:20",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-yx-2",
        "role": "assistant",
        "content": "结论：**官方旗舰店 ¥239 最划算**，比另两家低 ¥30 和 ¥48，且是原厂件。\n\n三家对比：旗舰店 ¥239（含 2 主刷 + 4 边刷 + 4 滤芯，包邮）；第三方 A ¥269（同规格，非原厂）；第三方 B ¥287（多两块抹布，但你机器不支持）。\n\n历史价看，¥239 接近近半年低点，建议现在买。要我生成下单审批卡吗？",
        "time": "14:21",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "shopping_compare(sku=\"robot-vacuum-kit\")",
            "summary": "三平台同规格比价，过滤不支持型号"
          },
          {
            "tool": "shopping_price_history(sku=\"robot-vacuum-kit\", range=\"180d\")",
            "summary": "当前价接近半年低点"
          }
        ],
        "approvalId": null,
        "memoryBadge": "召回记忆 r1 · 只买原厂耗材",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-yx-3",
        "role": "user",
        "content": "下单吧，就旗舰店那家。",
        "time": "14:23",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-yx-4",
        "role": "assistant",
        "content": "已生成单次审批卡：旗舰店耗材套装 ¥239，含比价快照与商品链接，30 分钟内有效。\n\n审批通过我只提交这一单，不会加购、不会用你的支付方式自动续费；下单后回读订单号再告诉你。",
        "time": "14:23",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": "ap-travel-pay",
        "memoryBadge": "单次授权 · 不保存支付方式",
        "model": "GLM-5.3-Flash",
        "tokens": "318 tokens · 6420ms"
      }
    ],
    "zhiwei": [
      {
        "id": "sd-zw-1",
        "role": "user",
        "content": "《深度工作》第三章，帮我压成三句话。",
        "time": "20:10",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-zw-2",
        "role": "assistant",
        "content": "三句话版本：\n\n1. 深度工作是需要长时间无干扰才能产生的认知状态，它稀缺且价值高。\n2. 它的敌人不是懒惰，而是「注意力残留」——频繁切换让大脑一直带着上一件事。\n3. 训练方法不是靠意志力，而是把深度时段变成固定仪式与可量化产出。\n\n出处：第三章「深度工作是有意义的」，对应纸质书 P78–P96。",
        "time": "20:11",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "notes_search(book=\"深度工作\", chapter=3)",
            "summary": "定位 P78–P96 原文段落"
          }
        ],
        "approvalId": null,
        "memoryBadge": "召回记忆 r1 · 摘要标注页码",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-zw-3",
        "role": "user",
        "content": "加到我周五的复习里。",
        "time": "20:12",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-zw-4",
        "role": "assistant",
        "content": "已加入间隔复习队列：本周五 20:00 第一次回顾，下周二第二次，两周后第三次。\n\n复习卡里带原文页码和这三句话，到时你只看卡片就能回忆，不用翻书。要不要顺便把第四章也排上？",
        "time": "20:12",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "spaced_review_add(item=\"深度工作-ch3\", schedule=\"1d/4d/14d\")",
            "summary": "写入复习队列"
          }
        ],
        "approvalId": null,
        "memoryBadge": "复习计划已登记",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      }
    ],
    "zhuma": [
      {
        "id": "sd-zm-1",
        "role": "user",
        "content": "回家自动开灯这条这两天没触发，帮我看看。",
        "time": "21:05",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-zm-2",
        "role": "assistant",
        "content": "查到原因了：**触发条件写成了「门锁解锁 且 玄关光照 < 50 lux」，但玄关传感器这两天离线**，所以第二条永远为假。\n\n改动很小：把光照条件降级为「可选」，传感器离线时只按门锁解锁触发；同时给传感器加一条离线告警，避免以后静默失效。\n\ndiff 只有 3 行，回滚方式是保留旧版本 `v12`，随时切回。要我改吗？",
        "time": "21:06",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "automation_get_logs(id=\"auto-return-light\", days=3)",
            "summary": "定位到光照条件恒为假"
          },
          {
            "tool": "device_health(device=\"hall-sensor\")",
            "summary": "确认玄关光照传感器离线 52 小时"
          }
        ],
        "approvalId": null,
        "memoryBadge": "召回记忆 r1 · 改动需给回滚",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-zm-3",
        "role": "user",
        "content": "按你说的改，别碰门锁那条。",
        "time": "21:08",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-zm-4",
        "role": "assistant",
        "content": "已改完并通过语法与条件模拟校验。只动了 `auto-return-light` 这一条，门锁相关自动化**一行未碰**（diff 里已高亮确认）。\n\n新版本 `v13` 已生效，旧版 `v12` 保留可一键回滚。传感器离线告警也加上了，下次它再掉线你会先收到通知。",
        "time": "21:08",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "automation_update(id=\"auto-return-light\", version=\"v13\")",
            "summary": "条件降级 + 离线告警，保留 v12 回滚点"
          }
        ],
        "approvalId": null,
        "memoryBadge": "单条改动 · 门锁未触碰",
        "model": "GLM-5.3",
        "tokens": "318 tokens · 6420ms"
      }
    ],
    "qiju": [
      {
        "id": "sd-qj-1",
        "role": "user",
        "content": "今晚 23:00 还是老规矩，关灯、拉窗帘、空调 25.5。",
        "time": "22:50",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-qj-2",
        "role": "assistant",
        "content": "已按「晚安模式」执行：书房主灯关闭、遮光帘闭合至 0%、卧室空调切到睡眠风 25.5°C，三项都回读确认成功。\n\n顺手把卧室空气检测也看了一眼，PM2.5 12、CO₂ 780，都在舒适区，不用开净化器。晚安，BaJao。",
        "time": "22:50",
        "reasoning": "",
        "toolTraces": [
          {
            "tool": "home_run_scene(scene=\"goodnight\")",
            "summary": "关主灯 + 合帘 + 空调睡眠档，逐项回读"
          },
          {
            "tool": "home_read_sensor(room=\"bedroom\")",
            "summary": "PM2.5 12 / CO₂ 780，均在舒适区"
          }
        ],
        "approvalId": null,
        "memoryBadge": "召回记忆 r2 · 晚安场景参数",
        "model": "GLM-5.3-Flash",
        "tokens": "318 tokens · 6420ms"
      },
      {
        "id": "sd-qj-3",
        "role": "user",
        "content": "玄关摄像头关一下，快递要上门。",
        "time": "22:52",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": null,
        "memoryBadge": "",
        "model": "",
        "tokens": ""
      },
      {
        "id": "sd-qj-4",
        "role": "assistant",
        "content": "这是安防类操作，按你的规则必须先审批。已生成审批卡：**玄关摄像头隐私模式关闭 30 分钟**，22:52 起算，到期自动恢复。\n\n在你签批前摄像头保持原状态；批了之后我只会关这一个设备，不动门锁、不动其它摄像头。",
        "time": "22:52",
        "reasoning": "",
        "toolTraces": [],
        "approvalId": "ap-home-cam",
        "memoryBadge": "安防动作 · 强制人工审批",
        "model": "GLM-5.3-Flash",
        "tokens": "318 tokens · 6420ms"
      }
    ]
  },
  "groups": [
    {
      "id": "mfg-dual-audit",
      "name": "周末出行筹备协同群",
      "description": "巡界（路线与班次）+ 远行（比价与采买）+ 小点（汇总与请示）",
      "memberIds": [
        "xiaodian",
        "xunjie",
        "yuanxing"
      ],
      "usedBudget": 3,
      "maxBudget": 6,
      "events": [
        "BaJao 手机端发起委托：周六带家人去青城山，需要一天往返、预算 ¥800 以内",
        "Handoff #1：巡界 · 出行管家 排出三条往返路线与最晚出发时间",
        "Handoff #2：远行 · 采买管家 比价山上补给与雨具，给出清单与总价",
        "小点 汇总两份方案，生成一份含预算与备选的单次确认卡"
      ],
      "messages": [
        {
          "id": "gm-trip-1",
          "authorKind": "user",
          "content": "周六想带家人去青城山，一天往返，预算 ¥800 内。请 @巡界 排路线，@远行 比价补给，最后 @小点 汇总给我一张确认卡。",
          "mentions": [
            "xunjie",
            "yuanxing",
            "xiaodian"
          ],
          "time": "16:05",
          "model": "",
          "tokens": "",
          "approvalId": null
        },
        {
          "id": "gm-trip-2",
          "authorKind": "bot",
          "content": "**路线结论（周六往返）**\n推荐 A：自驾 07:00 出发，走成灌高速，单程 1h20，景区停车 ¥20/天；备选 B：高铁到青城山站再换乘，全程 2h10，但周六早班余票只剩 9 张；备选 C：包车，往返 ¥420，最省心但挤压补给预算。\n\n**时间安排**：07:00 出发 → 08:30 到山门 → 12:00 山上午餐 → 15:30 下山 → 17:30 到家。最晚 08:00 必须出发，否则回程会撞晚高峰。\n\n**预算占用**：过路油费约 ¥180，停车 ¥20。",
          "mentions": [],
          "time": "16:06",
          "dotId": "xunjie",
          "handoffTag": "Handoff #1 · 路线与班次编排",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        },
        {
          "id": "gm-trip-3",
          "authorKind": "bot",
          "content": "**补给清单与比价（4 人份）**\n水 4 瓶 ¥12、能量棒 8 根 ¥36、水果 ¥28、一次性雨衣 4 件 ¥24、创可贴与晕车药 ¥18，合计 **¥118**，比景区内购买便宜约 ¥90。\n\n**预算合计**：路线 ¥200 + 补给 ¥118 + 门票 4×¥20 = ¥80，共 **¥398**，留 ¥402 缓冲，够应付临时加项。\n\n雨具建议必带：周六下午有 40% 降水概率。",
          "mentions": [],
          "time": "16:07",
          "dotId": "yuanxing",
          "handoffTag": "Handoff #2 · 补给比价与清单",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        },
        {
          "id": "gm-trip-4",
          "authorKind": "bot",
          "content": "汇总成一张确认卡了，BaJao：\n\n**方案**：周六 07:00 自驾出发，青城山一日往返，17:30 前到家。**预算**：¥398 预计支出，¥800 上限内留 ¥402 缓冲。**待你确认**：是否按 A 方案锁停车位、是否让我把补给清单下单。\n\n两项都只在你点确认后才执行；不确认就什么都不动。",
          "mentions": [],
          "time": "16:08",
          "dotId": "xiaodian",
          "handoffTag": "汇总 · 生成单次确认卡",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": "ap-release-doc"
        }
      ]
    },
    {
      "id": "fin-ic-review",
      "name": "月度账单复核群",
      "description": "观澜（账单归集）+ 守正（独立只读复核）+ 小点（对外汇报）",
      "memberIds": [
        "guanlan",
        "shouzheng",
        "xiaodian"
      ],
      "usedBudget": 2,
      "maxBudget": 5,
      "events": [
        "BaJao 发起 11 月账单复核，要求给出可执行的三条削减动作",
        "Handoff #1：观澜 归集 11 月流水，标注异常与订阅占用",
        "Handoff #2：守正 独立复核数据口径与隐私边界，确认无越权读取",
        "小点 按三段式输出月度结论与三项待批动作"
      ],
      "messages": [
        {
          "id": "gm-bill-1",
          "authorKind": "user",
          "content": "11 月账单帮我复核一遍，给我三条能立刻做的削减动作。@观澜 先出数据，@守正 复核口径。",
          "mentions": [
            "guanlan",
            "shouzheng"
          ],
          "time": "10:00",
          "model": "",
          "tokens": "",
          "approvalId": null
        },
        {
          "id": "gm-bill-2",
          "authorKind": "bot",
          "content": "**11 月账单概览**：总支出 ¥6,842，比 10 月多 ¥612（+9.8%）。\n\n**异常项**：餐饮 ¥1,980，环比 +31%，主要是外卖频次从 12 次涨到 21 次；交通 ¥740，环比 +18%，含两次机场往返。\n\n**订阅占用**：7 项共 ¥386，占可支配支出 5.6%。",
          "mentions": [],
          "time": "10:02",
          "dotId": "guanlan",
          "handoffTag": "Handoff #1 · 流水归集与异常标注",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        },
        {
          "id": "gm-bill-3",
          "authorKind": "bot",
          "content": "**复核结论：口径可信，边界合规。**\n\n数据侧：流水已去重，退款单独冲抵，未见重复计账；餐饮异常的频次归因有原始订单支撑。\n\n边界侧：全程只读银行流水与订阅清单，未读取账户余额明细以外的任何信息，未外发任何数据。\n\n一处提醒：观澜建议「取消视频会员」时引用了观看记录，这属于行为数据，建议下次先征得你同意再读取。",
          "mentions": [],
          "time": "10:04",
          "dotId": "shouzheng",
          "handoffTag": "Handoff #2 · 独立只读复核 (VERIFIED_PASS)",
          "model": "GLM-5.3-Flash",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        },
        {
          "id": "gm-bill-4",
          "authorKind": "bot",
          "content": "汇总三条可立刻做的动作，BaJao：\n\n1. **砍订阅**：视频会员 + 云盘会员，月省 ¥96；\n2. **外卖降频**：从每周 5 次压到 3 次，月省约 ¥420；\n3. **交通优化**：机场往返改预约拼车，单次省 ¥60。\n\n三项合计月省约 ¥636，接近你「压缩 10%」的目标。需要我逐项生成审批卡吗？",
          "mentions": [],
          "time": "10:05",
          "dotId": "xiaodian",
          "handoffTag": "汇总 · 三项可执行动作",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        }
      ]
    },
    {
      "id": "release-sprint",
      "name": "家庭周会与家务分工群",
      "description": "小点（主持与汇总）+ 筑码（自动化落地）+ 栖居（生活安排）",
      "memberIds": [
        "xiaodian",
        "zhuma",
        "qiju"
      ],
      "usedBudget": 2,
      "maxBudget": 6,
      "events": [
        "周日晚家庭周会：确认下周家务分工与三条自动化改造",
        "Handoff #1：栖居 给出下周生活安排与耗材库存",
        "Handoff #2：筑码 把重复家务转成自动化脚本草案",
        "小点 收敛为三项可执行项并排入下周日程"
      ],
      "messages": [
        {
          "id": "gm-week-1",
          "authorKind": "user",
          "content": "开个周会。@栖居 说下下周家里要办的事和缺的东西，@筑码 看看哪些能自动化掉。",
          "mentions": [
            "qiju",
            "zhuma"
          ],
          "time": "20:00",
          "model": "",
          "tokens": "",
          "approvalId": null
        },
        {
          "id": "gm-week-2",
          "authorKind": "bot",
          "content": "**下周家务清单**：周一、周四扫地机清尘盒；周三浇花；周五换床单；周六采购（纸巾、洗衣液、猫粮）。\n\n**库存预警**：洗衣液剩约 1 周、猫粮剩 5 天，建议周六一并补。\n\n**可自动化**：扫地机定时（已支持）、浇花提醒（可用传感器触发）。",
          "mentions": [],
          "time": "20:02",
          "dotId": "qiju",
          "handoffTag": "Handoff #1 · 生活安排与库存",
          "model": "GLM-5.3-Flash",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        },
        {
          "id": "gm-week-3",
          "authorKind": "bot",
          "content": "**可自动化三条（草案）**\n1. 扫地机每周一/四 10:00 自动清扫（人不在家时段）；\n2. 花盆湿度低于 30% 时推送浇水提醒，而不是自动浇水（避免淹根）；\n3. 洗衣液/猫粮库存低于阈值时自动加入采买清单。\n\n三条都不涉及门锁与摄像头，属低风险；脚本写好先跑只读演练，确认不误触发再启用。",
          "mentions": [],
          "time": "20:04",
          "dotId": "zhuma",
          "handoffTag": "Handoff #2 · 自动化草案",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        },
        {
          "id": "gm-week-4",
          "authorKind": "bot",
          "content": "收敛成三项，已排进下周：\n\n1. **周一/周四 10:00** 扫地机自动清扫；\n2. **每天 09:00** 花盆湿度检查（只提醒，不自动浇水）；\n3. **周六 10:00** 采买清单确认，含洗衣液与猫粮。\n\n三项都设了「先演练后启用」，第一次执行会先发预览给你。",
          "mentions": [],
          "time": "20:05",
          "dotId": "xiaodian",
          "handoffTag": "汇总 · 三项排期",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        }
      ]
    },
    {
      "id": "home-roadshow",
      "name": "健康作息守护群",
      "description": "栖居（睡眠与环境）+ 知微（用脑节奏）+ 小点（周报）",
      "memberIds": [
        "qiju",
        "zhiwei",
        "xiaodian"
      ],
      "usedBudget": 3,
      "maxBudget": 5,
      "events": [
        "BaJao 反馈连续一周入睡偏晚，发起作息改善",
        "Handoff #1：栖居 读取睡眠摘要与环境数据（只读）",
        "Handoff #2：知微 调整晚间用脑与阅读节奏",
        "小点 生成 21 天作息计划并设为每日跟进"
      ],
      "messages": [
        {
          "id": "gm-sleep-1",
          "authorKind": "user",
          "content": "这周基本都 1 点后才睡，白天很困。@栖居 看下我的睡眠数据，@知微 帮我把晚上安排改一改。",
          "mentions": [
            "qiju",
            "zhiwei"
          ],
          "time": "21:30",
          "model": "",
          "tokens": "",
          "approvalId": null
        },
        {
          "id": "gm-sleep-2",
          "authorKind": "bot",
          "content": "**睡眠摘要（近 7 天，只读）**：平均入睡 01:12，平均时长 6h05，深睡占比 17%（偏低）；卧室平均温度 24.8°C、CO₂ 峰值 1,240ppm。\n\n两个明显干扰：睡前房间偏暖，以及 23:00 后仍有屏幕使用记录。\n\n建议：22:40 把卧室降到 22.5°C，23:00 后书房灯自动转暖光 2700K。",
          "mentions": [],
          "time": "21:32",
          "dotId": "qiju",
          "handoffTag": "Handoff #1 · 睡眠与环境（只读）",
          "model": "GLM-5.3-Flash",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        },
        {
          "id": "gm-sleep-3",
          "authorKind": "bot",
          "content": "**晚间节奏调整**：把阅读和复盘从 23:00 前移到 21:30–22:30，23:00 后只留纸质书或不做需要决策的事。\n\n你的复习卡也一起前移，避免深夜做记忆类任务——那段时间的记忆巩固效率最低。\n\n我不做任何强制提醒轰炸，只在 22:40 给一次温和提示。",
          "mentions": [],
          "time": "21:34",
          "dotId": "zhiwei",
          "handoffTag": "Handoff #2 · 晚间用脑节奏",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        },
        {
          "id": "gm-sleep-4",
          "authorKind": "bot",
          "content": "21 天计划已生成，今天算第 1 天：\n\n1. 22:40 卧室降温至 22.5°C；\n2. 23:00 书房转暖光并提示一次；\n3. 每天 08:00 记录昨晚入睡与时长。\n\n每 7 天我给你一份对比，第 21 天出总结。中途想停随时说。",
          "mentions": [],
          "time": "21:35",
          "dotId": "xiaodian",
          "handoffTag": "汇总 · 21 天计划",
          "model": "GLM-5.3",
          "tokens": "342 tokens · 6120ms",
          "approvalId": null
        }
      ]
    }
  ],
  "approvals": [
    {
      "id": "ap-mfg-schedule",
      "dotId": "jinggong",
      "groupId": null,
      "linkedGoalId": "goal-mfg-schedule",
      "categoryLabel": "日程变更 · 单次授权",
      "title": "把周四复盘会改到 10:30，并预留 13:00–14:00 路程时间",
      "subtitle": "涉及 3 位参会人 · 绑定原时间对照与 requestKey",
      "description": "仅向日历提交这一条改期与一段私人占用；若你签批前日历已被手动改动，写入会自动拒绝，避免覆盖你的调整。",
      "boundaryNote": "不读取参会人日历明细，不代你向任何人承诺新时间。",
      "previewContent": "intent: move_meeting\nmeeting: 周四复盘会\nfrom: 14:00-15:00\nto: 10:30-11:30\nbuffer: 13:00-14:00 (路上 · 勿排)\nattendees: 3\ncalendar_snapshot_hash: sha256:7c1a4e90b3",
      "approveLabel": "确认改期",
      "expiresAt": "今天 18:00 前有效",
      "status": "pending"
    },
    {
      "id": "ap-fin-thesis",
      "dotId": "guanlan",
      "groupId": "fin-ic-review",
      "linkedGoalId": "goal-fin-research",
      "categoryLabel": "订阅取消 · 单次授权",
      "title": "取消视频会员与云盘会员（月省 ¥96）",
      "subtitle": "近 90 天零使用 · 下个账期生效",
      "description": "只提交这两个订阅的取消请求，不动其它五项；若取消页出现「已扣费」状态则中止并回报。",
      "boundaryNote": "无支付权限、无转账能力，不接触你的支付方式。",
      "previewContent": "intent: cancel_subscriptions\nitems: [video-premium ¥45/mo, cloud-drive ¥51/mo]\nsaving: ¥96/mo (¥1152/yr)\neffective: next_billing_cycle\nother_subscriptions: untouched (5)",
      "approveLabel": "确认取消",
      "expiresAt": "本月底前有效",
      "status": "pending"
    },
    {
      "id": "ap-cpg-price",
      "dotId": "xunjie",
      "groupId": null,
      "linkedGoalId": null,
      "categoryLabel": "票务改签 · 单次授权",
      "title": "周五晚高铁改签至 19:10 班次（补差 ¥58）",
      "subtitle": "避开 18:00 航班延误风险 · 含改签前后对照",
      "description": "仅提交一次改签请求，补差金额 ¥58；若票价在你确认后发生变化则中止，不自动接受新价格。",
      "boundaryNote": "不代付、不持有证件照片，改签由你在 12306 确认支付。",
      "previewContent": "intent: rebook_train\nfrom: G1234 17:30\nto: G1238 19:10\nprice_delta: ¥58\nrefund_policy: 开车前 30 分钟可退\nseat: 二等座 07车 12A",
      "approveLabel": "确认改签",
      "expiresAt": "发车前 30 分钟",
      "status": "pending"
    },
    {
      "id": "ap-travel-pay",
      "dotId": "yuanxing",
      "groupId": null,
      "linkedGoalId": null,
      "categoryLabel": "下单采买 · 单次授权",
      "title": "下单扫地机原厂耗材套装 ¥239（旗舰店）",
      "subtitle": "三家比价后最低 · 当前价接近半年低点",
      "description": "只提交这一单，不加购、不勾选自动续费；下单后回读订单号与实付金额给你核对。",
      "boundaryNote": "不保存支付方式，支付环节由你本人完成。",
      "previewContent": "intent: place_order\nsku: robot-vacuum-kit (2 主刷 + 4 边刷 + 4 滤芯)\nmerchant: 官方旗舰店\nprice: ¥239 (lowest of 3)\nprice_history: near 180d low\npayment: 由本人完成",
      "approveLabel": "确认下单",
      "expiresAt": "30 分钟内有效",
      "status": "pending"
    },
    {
      "id": "ap-release-doc",
      "dotId": "xiaodian",
      "groupId": "mfg-dual-audit",
      "linkedGoalId": "goal-v12-release",
      "categoryLabel": "外发消息 · 单次授权",
      "title": "把周六出行方案与预算发到家庭群",
      "subtitle": "含路线、补给清单与 ¥398 预算测算",
      "description": "仅发送这一条汇总消息到家庭群，不含你的位置实时共享与任何账户信息；发送后回读消息 ID。",
      "boundaryNote": "不外发健康数据、账单明细与家庭住址。",
      "previewContent": "intent: send_message\nchannel: 家庭群\ntarget: family-group\ncontent: 周六青城山一日往返方案 + 补给清单 + ¥398 预算\nattachments: none\npii_scan: passed",
      "approveLabel": "确认发送",
      "expiresAt": "今天 20:00 前有效",
      "status": "pending"
    },
    {
      "id": "ap-macbook-read",
      "dotId": "zhuma",
      "groupId": null,
      "linkedGoalId": "goal-memory-test",
      "categoryLabel": "设备读取 · 单次授权",
      "title": "读取书房 MacBook Pro 屏幕，排查自动化脚本报错",
      "subtitle": "一次性快照 · 仅当前窗口 · 5 分钟后失效",
      "description": "仅抓取当前前台窗口一张快照用于定位报错行，不录屏、不读剪贴板、不访问文件系统。",
      "boundaryNote": "快照 token 一次性，过期即作废；不上传到任何外部服务。",
      "previewContent": "intent: device_snapshot\ndevice: BaJao 的 MacBook Pro\nscope: frontmost_window\nclipboard: denied\nfilesystem: denied\nttl: 5min\ntoken: once",
      "approveLabel": "允许一次读取",
      "expiresAt": "5 分钟内有效",
      "status": "approved"
    },
    {
      "id": "ap-home-cam",
      "dotId": "qiju",
      "groupId": null,
      "linkedGoalId": null,
      "categoryLabel": "安防设备 · 强制审批",
      "title": "玄关摄像头关闭隐私模式 30 分钟",
      "subtitle": "快递上门临时关闭 · 到期自动恢复",
      "description": "仅关闭玄关这一台摄像头的隐私模式，30 分钟后自动恢复；不动门锁与其它摄像头。",
      "boundaryNote": "不读取、不存储任何画面；操作后回读设备状态确认。",
      "previewContent": "intent: set_device_state\ndevice: 玄关摄像头\nprivacy_mode: false\nduration: 30min\nauto_revert: true\nother_devices: untouched\nlock: untouched",
      "approveLabel": "确认关闭 30 分钟",
      "expiresAt": "30 分钟内有效",
      "status": "pending"
    }
  ],
  "goals": [
    {
      "id": "goal-mfg-schedule",
      "dotId": "jinggong",
      "title": "周四体检与复盘会排期闭环（含路程缓冲）",
      "state": "attention",
      "statusLabel": "方案已复核通过 · 等待你确认改期 (2/4)",
      "usedRuns": 2,
      "maxRuns": 4,
      "approvalId": "ap-mfg-schedule",
      "criteria": [
        {
          "text": "检出周四 14:00 复盘会与 15:00 体检的零缓冲冲突",
          "done": true
        },
        {
          "text": "经守正独立只读复核并补齐「参会人拒绝改期」的退路",
          "done": true
        },
        {
          "text": "你确认后发出改期邀请并把 13:00–14:00 锁为路程时间",
          "done": false
        }
      ],
      "nextAction": "在审批抽屉确认《周四复盘会改期与路程预留》",
      "runs": [
        {
          "status": "复核通过，等待你确认",
          "time": "09:44",
          "summary": "守正补入备选退路并签署 VERIFIED_PASS，审批卡已生成。"
        },
        {
          "status": "冲突检出与方案生成",
          "time": "09:31",
          "summary": "守时检出零缓冲冲突，提出 10:30 改期并预留路程。"
        }
      ]
    },
    {
      "id": "goal-fin-research",
      "dotId": "guanlan",
      "title": "把家庭月度支出压缩 10%（目标 ¥684/月）",
      "state": "attention",
      "statusLabel": "三项削减动作已确认 · 待你批准执行 (2/3)",
      "usedRuns": 2,
      "maxRuns": 5,
      "approvalId": "ap-fin-thesis",
      "criteria": [
        {
          "text": "归集 11 月全部流水并标注异常项与订阅占用",
          "done": true
        },
        {
          "text": "经守正复核数据口径与隐私边界，确认无越权读取",
          "done": true
        },
        {
          "text": "你批准后执行订阅取消并跟踪下月账单验证效果",
          "done": false
        }
      ],
      "nextAction": "确认取消两个零使用订阅，月省 ¥96",
      "runs": [
        {
          "status": "口径复核通过",
          "time": "10:04",
          "summary": "守正确认去重与退款冲抵口径，提示行为数据需先征得同意。"
        },
        {
          "status": "流水归集完成",
          "time": "10:02",
          "summary": "11 月总支出 ¥6,842，餐饮环比 +31%，订阅占 5.6%。"
        }
      ]
    },
    {
      "id": "goal-v12-release",
      "dotId": "xiaodian",
      "title": "年度个人知识库整理与迁移上线",
      "state": "attention",
      "statusLabel": "迁移方案就绪 · 待你确认对外分享范围 (2/4)",
      "usedRuns": 2,
      "maxRuns": 4,
      "approvalId": "ap-release-doc",
      "criteria": [
        {
          "text": "盘点 3 个来源的笔记（本地、云盘、阅读器）并去重",
          "done": true
        },
        {
          "text": "建立统一标签体系与互链规则，抽样 50 条验证可检索",
          "done": true
        },
        {
          "text": "你确认后才把整理后的目录摘要分享给家人",
          "done": false
        }
      ],
      "nextAction": "确认是否把知识库目录摘要分享到家庭群",
      "runs": [
        {
          "status": "标签体系验证通过",
          "time": "15:20",
          "summary": "抽样 50 条，检索命中率 96%，重复条目已合并 128 条。"
        },
        {
          "status": "三源盘点完成",
          "time": "14:05",
          "summary": "本地 1,842 条、云盘 613 条、阅读器 407 条，去重后 2,734 条。"
        }
      ]
    },
    {
      "id": "goal-memory-test",
      "dotId": "zhuma",
      "title": "全屋自动化场景联调与回滚预案",
      "state": "running",
      "statusLabel": "正在灰度：3 条自动化先演练后启用 (2/3)",
      "usedRuns": 3,
      "maxRuns": 5,
      "approvalId": null,
      "criteria": [
        {
          "text": "修复「回家自动开灯」的光照条件依赖并加离线告警",
          "done": true
        },
        {
          "text": "三条新自动化完成只读演练，无误触发",
          "done": true
        },
        {
          "text": "连续 7 天稳定运行后移除人工复核",
          "done": false
        }
      ],
      "nextAction": "继续观察 7 天，每天回读一次执行日志",
      "runs": [
        {
          "status": "灰度第 2 天",
          "time": "21:08",
          "summary": "三条自动化各触发 4 次，全部符合预期，无越权动作。"
        },
        {
          "status": "脚本修复完成",
          "time": "21:06",
          "summary": "光照条件降级为可选，新增传感器离线告警，保留 v12 回滚点。"
        }
      ]
    },
    {
      "id": "goal-smart-home-setup",
      "dotId": "qiju",
      "title": "睡眠改善 21 天计划",
      "state": "completed",
      "statusLabel": "已完成 · 平均入睡提前 48 分钟",
      "usedRuns": 4,
      "maxRuns": 4,
      "approvalId": null,
      "criteria": [
        {
          "text": "连续 21 天记录入睡时间与卧室环境",
          "done": true
        },
        {
          "text": "22:40 降温与 23:00 暖光策略稳定执行",
          "done": true
        },
        {
          "text": "第 21 天对比基线，平均入睡提前 30 分钟以上",
          "done": true
        }
      ],
      "nextAction": "已归档，可在「我的工作」查看完整对比报告",
      "runs": [
        {
          "status": "计划完成",
          "time": "昨天 21:35",
          "summary": "平均入睡 00:24（基线 01:12），深睡占比 17%→22%。"
        },
        {
          "status": "第 14 天中期复盘",
          "time": "上周日",
          "summary": "入睡时间稳定在 00:30 前，CO₂ 峰值降至 980ppm。"
        }
      ]
    }
  ],
  "routines": [
    {
      "id": "rt-daily-2030",
      "title": "工作日晚 20:30 日终复盘（三段式）",
      "cron": "30 20 * * 1-5",
      "timezone": "Asia/Shanghai",
      "status": "active",
      "delivery": "飞书私聊 + Home 会话",
      "prompt": "盘点当天未关闭的目标、待审批请求与明日首优事项，按 BaJao 结论先行、三段以内格式投递。",
      "lastRun": "今天 20:30 待运行（昨日验证通过）"
    },
    {
      "id": "rt-shift-0730",
      "title": "每日 07:30 早间简报（天气 / 日程 / 通勤）",
      "cron": "30 7 * * *",
      "timezone": "Asia/Shanghai",
      "status": "active",
      "delivery": "飞书私聊",
      "prompt": "汇总今日天气与空气质量、前三项日程、通勤建议与是否需要提前出门，控制在三段内。",
      "lastRun": "今天 07:30 已投递"
    },
    {
      "id": "rt-roadshow-0820",
      "title": "每周日 20:20 下周计划与采买清单",
      "cron": "20 20 * * 0",
      "timezone": "Asia/Shanghai",
      "status": "paused",
      "delivery": "飞书私聊 + 家庭群摘要",
      "prompt": "汇总下周日程密度、家务分工、耗材库存与采买清单，标注需要 BaJao 拍板的事项。",
      "lastRun": "上周日 20:20 已投递（本周暂停）"
    }
  ],
  "memories": {
    "web:main": {
      "storeRevision": 4,
      "items": [
        {
          "id": "wmi_0001-sd",
          "workspaceJid": "web:main",
          "kind": "fact",
          "title": "汇报格式偏好",
          "content": "结论先行，正文不超过三段；不使用 Emoji；数字与结论放最前。",
          "canonicalKey": "bajao.report-preferences",
          "status": "active",
          "confidence": 0.98,
          "importance": 0.95,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "结论先行，正文不超过三段；不使用 Emoji；数字与结论放最前。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0002-sd",
          "workspaceJid": "web:main",
          "kind": "fact",
          "title": "日程硬约束",
          "content": "周五 16:00 之后不排任何评审会，重要会议尽量安排在 10:00–11:30 或 14:00–15:30。",
          "canonicalKey": "bajao.meeting-scheduling-rule",
          "status": "active",
          "confidence": 0.97,
          "importance": 0.9,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "周五 16:00 之后不排任何评审会，重要会议尽量安排在 10:00–11:30 或 14:00–15:30。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0003-sd",
          "workspaceJid": "web:main",
          "kind": "decision",
          "title": "外发消息一律单次授权",
          "content": "向家庭群、外部联系人或任何第三方发送消息前必须生成审批卡，不得批量代发。",
          "canonicalKey": "bajao.outbound-approval-policy",
          "status": "active",
          "confidence": 1,
          "importance": 0.96,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "向家庭群、外部联系人或任何第三方发送消息前必须生成审批卡，不得批量代发。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0004-sd",
          "workspaceJid": "web:main",
          "kind": "lesson",
          "title": "早间简报太长会被跳过",
          "content": "07:30 简报控制在三段以内时打开率明显更高，超过五段基本不看。",
          "canonicalKey": "bajao.briefing-length",
          "status": "active",
          "confidence": 0.9,
          "importance": 0.75,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "07:30 简报控制在三段以内时打开率明显更高，超过五段基本不看。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    },
    "web:86ccab1f-62f8-4bd8-b976-310bb77181f6": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi_0005-sd",
          "workspaceJid": "web:86ccab1f-62f8-4bd8-b976-310bb77181f6",
          "kind": "fact",
          "title": "会议默认时长与缓冲",
          "content": "内部复盘会默认 60 分钟；跨地点行程前后各留 15 分钟以上缓冲。",
          "canonicalKey": "bajao.meeting-defaults",
          "status": "active",
          "confidence": 0.95,
          "importance": 0.8,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "内部复盘会默认 60 分钟；跨地点行程前后各留 15 分钟以上缓冲。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0006-sd",
          "workspaceJid": "web:86ccab1f-62f8-4bd8-b976-310bb77181f6",
          "kind": "fact",
          "title": "深度工作时段",
          "content": "上午 09:30–11:30 是深度工作黄金时段，不排任何会议。",
          "canonicalKey": "bajao.focus-window",
          "status": "active",
          "confidence": 0.96,
          "importance": 0.88,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "上午 09:30–11:30 是深度工作黄金时段，不排任何会议。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    },
    "web:c97b824f-e570-4699-aeb0-3209f92b32e1": {
      "storeRevision": 3,
      "items": [
        {
          "id": "wmi_0007-sd",
          "workspaceJid": "web:c97b824f-e570-4699-aeb0-3209f92b32e1",
          "kind": "fact",
          "title": "月度预算上限",
          "content": "可支配支出月度上限 ¥7,500，订阅类合计不超过 ¥500/月。",
          "canonicalKey": "bajao.budget-cap",
          "status": "active",
          "confidence": 0.97,
          "importance": 0.9,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "可支配支出月度上限 ¥7,500，订阅类合计不超过 ¥500/月。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0008-sd",
          "workspaceJid": "web:c97b824f-e570-4699-aeb0-3209f92b32e1",
          "kind": "decision",
          "title": "订阅只保留在用项",
          "content": "连续 90 天零使用的订阅视为可取消候选，但取消前需本人批准。",
          "canonicalKey": "bajao.subscription-policy",
          "status": "active",
          "confidence": 0.95,
          "importance": 0.85,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "连续 90 天零使用的订阅视为可取消候选，但取消前需本人批准。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0009-sd",
          "workspaceJid": "web:c97b824f-e570-4699-aeb0-3209f92b32e1",
          "kind": "open_loop",
          "title": "12 月年度账单汇总",
          "content": "需要在 12 月 25 日前出年度支出总结，用于次年预算。",
          "canonicalKey": "bajao.year-end-review",
          "status": "active",
          "confidence": 0.8,
          "importance": 0.7,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "需要在 12 月 25 日前出年度支出总结，用于次年预算。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    },
    "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi_0010-sd",
          "workspaceJid": "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d",
          "kind": "decision",
          "title": "行为数据读取需先征得同意",
          "content": "观看记录、位置轨迹、健康明细属于行为数据，读取前需单独确认。",
          "canonicalKey": "bajao.behavior-data-consent",
          "status": "active",
          "confidence": 1,
          "importance": 0.95,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "观看记录、位置轨迹、健康明细属于行为数据，读取前需单独确认。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0011-sd",
          "workspaceJid": "web:3a131e14-d2fe-4919-8715-0fb7ea59bf1d",
          "kind": "fact",
          "title": "复核结论不得自批",
          "content": "守正只出 VERIFIED_PASS 或退回意见，放行决定权始终在本人。",
          "canonicalKey": "bajao.audit-independence",
          "status": "active",
          "confidence": 1,
          "importance": 0.93,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "守正只出 VERIFIED_PASS 或退回意见，放行决定权始终在本人。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    },
    "web:70928452-c599-4fd7-86c6-cc8e83894f2c": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi_0012-sd",
          "workspaceJid": "web:70928452-c599-4fd7-86c6-cc8e83894f2c",
          "kind": "fact",
          "title": "机场提前量",
          "content": "国内航班提前 90 分钟到机场；国际航班提前 150 分钟。",
          "canonicalKey": "bajao.airport-buffer",
          "status": "active",
          "confidence": 0.96,
          "importance": 0.85,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "国内航班提前 90 分钟到机场；国际航班提前 150 分钟。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0013-sd",
          "workspaceJid": "web:70928452-c599-4fd7-86c6-cc8e83894f2c",
          "kind": "fact",
          "title": "通勤偏好",
          "content": "优先地铁，其次预约车；周五 16:30 后不接受自驾走高速。",
          "canonicalKey": "bajao.commute-preference",
          "status": "active",
          "confidence": 0.94,
          "importance": 0.8,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "优先地铁，其次预约车；周五 16:30 后不接受自驾走高速。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    },
    "web:ac59e043-add7-440d-9d17-9fede82e848f": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi_0014-sd",
          "workspaceJid": "web:ac59e043-add7-440d-9d17-9fede82e848f",
          "kind": "fact",
          "title": "只买原厂耗材",
          "content": "扫地机、净水器等耗材只买原厂件，第三方价格再低也不考虑。",
          "canonicalKey": "bajao.oem-parts-only",
          "status": "active",
          "confidence": 0.97,
          "importance": 0.86,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "扫地机、净水器等耗材只买原厂件，第三方价格再低也不考虑。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0015-sd",
          "workspaceJid": "web:ac59e043-add7-440d-9d17-9fede82e848f",
          "kind": "fact",
          "title": "比价至少三家",
          "content": "单价超过 ¥100 的商品需至少三家比价，并参考 180 天价格曲线。",
          "canonicalKey": "bajao.price-compare-rule",
          "status": "active",
          "confidence": 0.95,
          "importance": 0.82,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "单价超过 ¥100 的商品需至少三家比价，并参考 180 天价格曲线。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    },
    "web:baa9c5cf-5990-4b32-a44b-6859e47c2c3d": {
      "storeRevision": 2,
      "items": [
        {
          "id": "wmi_0016-sd",
          "workspaceJid": "web:baa9c5cf-5990-4b32-a44b-6859e47c2c3d",
          "kind": "fact",
          "title": "摘要必须标页码",
          "content": "所有读书摘要需标注原书页码或章节位置，便于回查。",
          "canonicalKey": "bajao.digest-citation",
          "status": "active",
          "confidence": 0.96,
          "importance": 0.84,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "所有读书摘要需标注原书页码或章节位置，便于回查。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0017-sd",
          "workspaceJid": "web:baa9c5cf-5990-4b32-a44b-6859e47c2c3d",
          "kind": "fact",
          "title": "复习节奏",
          "content": "新内容按 1 天 / 4 天 / 14 天三轮复习，晚间 21:30 后不做记忆类任务。",
          "canonicalKey": "bajao.review-cadence",
          "status": "active",
          "confidence": 0.93,
          "importance": 0.8,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "新内容按 1 天 / 4 天 / 14 天三轮复习，晚间 21:30 后不做记忆类任务。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    },
    "web:a715634f-164e-4a26-8627-7d27fbe272af": {
      "storeRevision": 3,
      "items": [
        {
          "id": "wmi_0018-sd",
          "workspaceJid": "web:a715634f-164e-4a26-8627-7d27fbe272af",
          "kind": "fact",
          "title": "改脚本必须给回滚",
          "content": "任何自动化改动需保留上一版本号与一键回滚方式。",
          "canonicalKey": "bajao.rollback-required",
          "status": "active",
          "confidence": 1,
          "importance": 0.94,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "任何自动化改动需保留上一版本号与一键回滚方式。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0019-sd",
          "workspaceJid": "web:a715634f-164e-4a26-8627-7d27fbe272af",
          "kind": "decision",
          "title": "门锁自动化纳入审批",
          "content": "涉及门锁的脚本改动与执行均需单次审批，不得静默更新。",
          "canonicalKey": "bajao.lock-approval",
          "status": "active",
          "confidence": 1,
          "importance": 0.98,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "涉及门锁的脚本改动与执行均需单次审批，不得静默更新。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0020-sd",
          "workspaceJid": "web:a715634f-164e-4a26-8627-7d27fbe272af",
          "kind": "lesson",
          "title": "条件依赖传感器易静默失效",
          "content": "依赖单一传感器的触发条件在设备离线时会永久为假，需加离线告警。",
          "canonicalKey": "bajao.sensor-fail-silent",
          "status": "active",
          "confidence": 0.92,
          "importance": 0.88,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "依赖单一传感器的触发条件在设备离线时会永久为假，需加离线告警。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    },
    "web:dc41cf98-5fe8-483a-9605-93c31b1025ad": {
      "storeRevision": 3,
      "items": [
        {
          "id": "wmi_0021-sd",
          "workspaceJid": "web:dc41cf98-5fe8-483a-9605-93c31b1025ad",
          "kind": "fact",
          "title": "晚安场景参数",
          "content": "23:00 关主灯、遮光帘闭合至 0%、卧室空调睡眠风 25.5°C。",
          "canonicalKey": "bajao.goodnight-scene",
          "status": "active",
          "confidence": 0.97,
          "importance": 0.9,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "23:00 关主灯、遮光帘闭合至 0%、卧室空调睡眠风 25.5°C。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0022-sd",
          "workspaceJid": "web:dc41cf98-5fe8-483a-9605-93c31b1025ad",
          "kind": "decision",
          "title": "安防设备强制审批",
          "content": "门锁与摄像头等 risk=high 设备的状态变更一律 pending_approval，且不确定结果不重试。",
          "canonicalKey": "bajao.high-risk-approval",
          "status": "active",
          "confidence": 1,
          "importance": 0.98,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "门锁与摄像头等 risk=high 设备的状态变更一律 pending_approval，且不确定结果不重试。",
              "createdAt": "09:12"
            }
          ]
        },
        {
          "id": "wmi_0023-sd",
          "workspaceJid": "web:dc41cf98-5fe8-483a-9605-93c31b1025ad",
          "kind": "fact",
          "title": "卧室舒适区",
          "content": "温度 22.5–24°C、CO₂ < 1000ppm、PM2.5 < 35。",
          "canonicalKey": "bajao.bedroom-comfort",
          "status": "active",
          "confidence": 0.94,
          "importance": 0.78,
          "revision": 1,
          "updatedAt": "09:12",
          "provenance": {
            "sourceType": "web_user",
            "sourceId": null,
            "sessionId": null,
            "observedAt": null
          },
          "versions": [
            {
              "revision": 1,
              "changeType": "create",
              "content": "温度 22.5–24°C、CO₂ < 1000ppm、PM2.5 < 35。",
              "createdAt": "09:12"
            }
          ]
        }
      ]
    }
  },
  "smartHome": {
    "providers": [
      {
        "id": "prov-miot",
        "name": "米家通用 MIoT 网桥",
        "protocol": "内部隐藏 MCP · list_devices / set_device_property",
        "secretNote": "data/miot/<user-id>/auth.json 独立隔离",
        "status": "已扫码绑定",
        "deviceCount": 3,
        "lastSync": "刚刚"
      },
      {
        "id": "prov-ha",
        "name": "Home Assistant 家庭中枢",
        "protocol": "REST + Streamable HTTP MCP (home_*)",
        "secretNote": "AES-256-GCM 主机私钥密封存储",
        "status": "在线健康",
        "deviceCount": 3,
        "lastSync": "刚刚"
      }
    ],
    "devices": [
      {
        "id": "dev-light",
        "name": "书房主吸顶灯",
        "room": "书房",
        "provider": "米家 MIoT",
        "risk": "normal",
        "on": true,
        "stateText": "已开启 · 80% 4000K 暖白光",
        "activeLabel": "已开启 · 80% 4000K 暖白光",
        "offLabel": "已关闭"
      },
      {
        "id": "dev-ac",
        "name": "卧室变频空调",
        "room": "卧室",
        "provider": "Home Assistant",
        "risk": "normal",
        "on": true,
        "stateText": "睡眠风 25.5°C",
        "activeLabel": "睡眠风 25.5°C",
        "offLabel": "待机中"
      },
      {
        "id": "dev-curtain",
        "name": "客厅遮光帘",
        "room": "客厅",
        "provider": "米家 MIoT",
        "risk": "normal",
        "on": false,
        "stateText": "遮光帘已闭合 (0%)",
        "activeLabel": "已展开",
        "offLabel": "遮光帘已闭合 (0%)"
      },
      {
        "id": "dev-lock",
        "name": "玄关智能门锁",
        "room": "玄关",
        "provider": "Home Assistant",
        "risk": "high",
        "on": true,
        "stateText": "已上锁 · 今日 2 次开启",
        "activeLabel": "已上锁 · 今日 2 次开启",
        "offLabel": "未上锁"
      },
      {
        "id": "dev-cam",
        "name": "玄关摄像头",
        "room": "玄关",
        "provider": "米家 MIoT",
        "risk": "high",
        "on": true,
        "stateText": "隐私模式开启 · 不录像",
        "activeLabel": "隐私模式开启 · 不录像",
        "offLabel": "录像中"
      },
      {
        "id": "dev-robot",
        "name": "扫地机器人",
        "room": "全屋",
        "provider": "米家 MIoT",
        "risk": "normal",
        "on": false,
        "stateText": "待机 · 下次 周一 10:00",
        "activeLabel": "清扫中",
        "offLabel": "待机 · 下次 周一 10:00"
      }
    ],
    "commands": [
      {
        "tool": "home_run_scene",
        "target": "晚安模式",
        "detail": "关主灯 + 合帘 + 空调睡眠风 25.5°C，逐项回读确认",
        "status": "succeeded",
        "time": "22:50"
      },
      {
        "tool": "home_read_sensor",
        "target": "卧室环境",
        "detail": "PM2.5 12 / CO₂ 780 / 24.1°C，均在舒适区",
        "status": "succeeded",
        "time": "22:50"
      },
      {
        "tool": "home_set_state",
        "target": "玄关摄像头",
        "detail": "privacy_mode=true（经审批 shcmd_cam_901 后执行并回读）",
        "status": "succeeded",
        "time": "21:40"
      },
      {
        "tool": "home_set_state",
        "target": "书房主吸顶灯",
        "detail": "power=on, brightness=80%, 4000K",
        "status": "succeeded",
        "time": "19:47"
      },
      {
        "tool": "home_set_state",
        "target": "玄关智能门锁",
        "detail": "lock（到期自动执行，未经审批的解锁请求已阻断）",
        "status": "succeeded",
        "time": "18:20"
      },
      {
        "tool": "home_set_state",
        "target": "客厅遮光帘",
        "detail": "position=0（请求被拒：不在本时段场景白名单）",
        "status": "blocked",
        "time": "17:05"
      }
    ]
  },
  "capabilities": {
    "skills": [
      {
        "id": "sk-1",
        "name": "workspace-memory-v2",
        "scope": "内置 Built-in",
        "version": "v2.4.0",
        "desc": "事实 / 决策 / 经验 / 待跟进四类工作区记忆，带 expectedRevision CAS 并发保护与溯源版本史。",
        "enabled": true
      },
      {
        "id": "sk-2",
        "name": "adversarial-review",
        "scope": "内置 Built-in",
        "version": "v1.3.0",
        "desc": "驱动执行型 Dot 与零写权限复核 Dot 的反向证据链核验，签署 VERIFIED_PASS 后才放行高风险动作。",
        "enabled": true
      },
      {
        "id": "sk-3",
        "name": "guarded-browser-read",
        "scope": "宿主机 Host",
        "version": "v1.2.1",
        "desc": "受控读页与注入剥离（GuardedReader），只读公开页面，不携带登录态。",
        "enabled": true
      },
      {
        "id": "sk-4",
        "name": "routine-scheduler",
        "scope": "内置 Built-in",
        "version": "v2.1.0",
        "desc": "Cron 例行任务、投递渠道绑定与运行期记忆只读约束。",
        "enabled": true
      },
      {
        "id": "sk-5",
        "name": "price-watch",
        "scope": "工作区 Workspace",
        "version": "v1.0.4",
        "desc": "商品历史价曲线与降价阈值监控，只读、不自动下单。",
        "enabled": false
      }
    ],
    "mcps": [
      {
        "name": "calendar-bridge",
        "transport": "Streamable HTTP",
        "status": "Active",
        "desc": "日历读写桥接，写入前强制挂起为审批态，支持变更邀请与回读校验。",
        "tools": [
          "calendar_find_conflicts",
          "calendar_propose_move",
          "calendar_apply_change"
        ],
        "boundDots": "守时"
      },
      {
        "name": "finance-readonly",
        "transport": "Scoped Readonly Bridge",
        "status": "Active",
        "desc": "账单流水、订阅清单与预算只读查询；物理隔离支付与转账接口。",
        "tools": [
          "finance_list_subscriptions",
          "finance_query_flow",
          "finance_usage_scan"
        ],
        "boundDots": "观澜、守正"
      },
      {
        "name": "home-mcp",
        "transport": "Local Device Node",
        "status": "Active",
        "desc": "全屋设备状态读取与场景执行；门锁与摄像头走强制审批通道。",
        "tools": [
          "home_list_devices",
          "home_set_state",
          "home_run_scene",
          "home_read_sensor"
        ],
        "boundDots": "栖居、筑码"
      },
      {
        "name": "travel-and-map",
        "transport": "Streamable HTTP",
        "status": "Active",
        "desc": "路线规划、班次与航班状态只读查询；票务写操作交由本人完成。",
        "tools": [
          "map_route",
          "travel_flight_status",
          "travel_watch_create"
        ],
        "boundDots": "巡界"
      }
    ],
    "plugins": [
      {
        "name": "smartdot-feishu-bridge",
        "version": "1.4.2",
        "desc": "飞书私聊与群话题双向消息路由、流式卡片更新与手机端单次签批回调。",
        "enabled": true
      },
      {
        "name": "smartdot-miot-adapter",
        "version": "1.1.0",
        "desc": "米家扫码登录会话管理与通用 MIoT 物模型属性推断。",
        "enabled": true
      },
      {
        "name": "smartdot-notes-sync",
        "version": "0.9.3",
        "desc": "本地笔记与阅读器书摘的双向同步，冲突时保留双版本不覆盖。",
        "enabled": false
      }
    ]
  },
  "channels": [
    {
      "name": "飞书 (Feishu / Lark)",
      "connected": true,
      "boundWorkspace": "web:main (小点 & 守时手机审批)",
      "aclRule": "仅允许本人私聊发起长委托与签批",
      "route": "流式卡片实时投递"
    },
    {
      "name": "Telegram Bot",
      "connected": true,
      "boundWorkspace": "web:main (小点)",
      "aclRule": "仅绑定账号可用，群组需 @ 触发",
      "route": "Bot API 长轮询"
    },
    {
      "name": "微信 / 企微入口",
      "connected": false,
      "boundWorkspace": "—",
      "aclRule": "未绑定，保持关闭",
      "route": "—"
    },
    {
      "name": "Discord / WhatsApp",
      "connected": false,
      "boundWorkspace": "—",
      "aclRule": "未绑定，保持关闭",
      "route": "—"
    }
  ],
  "usageStats": {
    "totalCalls": 31,
    "totalTokens": 26480,
    "providers": [
      {
        "name": "Smart Dot Router · 深度推理",
        "model": "auto/glm-5.3",
        "endpoint": "https://router.smartdot.dev/v1",
        "enabled": true,
        "role": "小点、守时、观澜、知微、筑码",
        "latency": "4.1s"
      },
      {
        "name": "Smart Dot Router · 快速响应",
        "model": "auto/glm-5.3-flash",
        "endpoint": "https://router.smartdot.dev/v1",
        "enabled": true,
        "role": "守正、巡界、远行、栖居",
        "latency": "1.7s"
      },
      {
        "name": "备用通道（未启用）",
        "model": "fallback",
        "endpoint": "https://router.smartdot.dev/v1",
        "enabled": false,
        "role": "主通道故障时手动切换",
        "latency": "—"
      }
    ]
  }
};


window.createInitialSmartDotState = function createInitialSmartDotState() {
  return JSON.parse(JSON.stringify(window.SMARTDOT_INITIAL_DATA));
};
