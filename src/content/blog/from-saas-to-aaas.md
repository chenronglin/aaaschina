---
title: "从 SaaS 到 AaaS：企业数字化的底层代码重写"
description: "席位制软件正在被结果即服务取代。本文拆解 MaaS → AaaS 的范式跃迁，以及为什么 2026 年是企业软件全链条重写的真正起点。"
pubDate: 2026-05-15
heroImage: "/blog-placeholder-1.jpg"
category: "paradigm-shift"
tags: ["digital-employee", "saas-transition", "seat-license-end"]
readingTime: 8
---

> "软件本身已经不再是产品的核心，会做事的智能体才是。"

过去二十年，全球企业 IT 预算的最大单项是 **SaaS 订阅**。Salesforce、Workday、ServiceNow 用席位制（Per-Seat License）把企业流程切成一个个 SKU。但 2025 年之后，这套范式开始松动。

## 一、从 MaaS 到 AaaS 的三步跃迁

- **MaaS（Model-as-a-Service）**：把通用大模型当 API 卖，按 token 计费。代表：OpenAI、Anthropic 早期商业化。
- **APaaS（Agent Platform-as-a-Service）**：在模型之上加编排、记忆、工具调用，卖"搭建智能体的平台"。代表：LangChain Platform、Dify、扣子。
- **AaaS（Agent-as-a-Service）**：直接卖**会做事的数字员工**。客户不关心你用了什么模型、什么编排框架，只关心"任务有没有被完成、KPI 有没有达成"。代表：Intercom Fin AI、Sierra AI、Klarna 的 AI 客服。

## 二、为什么 2026 年是临界点

Gartner 在 2026 年初的 Predicts 报告里给出明确数字：**到 2026 年底，40% 的企业软件将具备原生智能体能力**。Grand View Research 预测 2030 年 AaaS 全球市场规模将达 **471 亿美元**。

更关键的是，**几家头部 SaaS 厂商已经主动放弃席位制**：

1. Intercom 把客服模块 Fin AI 改成"按成功解决次数计费" — 每次 $0.99
2. Salesforce 推出 Agentforce，按对话流次数（per-conversation）定价
3. ServiceNow Now Assist 把座位价拆成 base + outcome-based 混合模型

## 三、对中国厂商的启示

国内厂商正在跑步入场。沃丰科技、合力亿捷、融和科技 RonAgent 都在用类似的思路改造已有 SaaS 业务。但需要警惕三个陷阱：

- **包装陷阱**：把 ChatGPT API 套个壳就叫 AaaS，本质还是 MaaS
- **定价陷阱**：客户没有归因机制，"按结果付费" 变成 "结果不可对账"
- **数据陷阱**：智能体跨系统调用，权限和审计边界缺失

下一篇我们会拆解 AaaS 的**四层一体**架构（推理大脑 / 流程编排 / 弹性基础设施 / 合规审计），以及 MCP 和 A2A 两大协议如何成为新的"操作系统接口"。

---

*本文为 AaaS Insight 行业观察，部分数据引自 Gartner、Grand View Research 公开报告，不构成投资建议。*
