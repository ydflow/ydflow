<p align="center">
  <img src="./profile-banner.png" width="100%" alt="ydflow — AI Agent Engineering · Open Source，海边雏菊插画横幅" />
</p>

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/profile/signature-static.svg">
    <img src="./assets/profile/signature.svg" alt="Dream of building agents that learn from experience.">
  </picture>
</p>

<p align="center">
  <img src="./assets/profile/class.svg" alt="2028 届在校生" />
  <img src="./assets/profile/focus.svg" alt="专注 AI Agent" />
  <a href="mailto:m5a5@163.com"><img src="./assets/profile/email.svg" alt="Email: m5a5@163.com" /></a>
</p>

## 👋 关于我

你好，我是 **ydflow**，2028 届本科生，正在寻找 **AI Agent 开发实习**。欢迎通过 [m5a5@163.com](mailto:m5a5@163.com) 联系我。

我关注 **Agent 记忆、评测与自我改进**。一段经验该在什么时候被记住？当 Agent 再次遇到同类任务，怎样验证这段记忆真的帮到了它？

我在 [Trail](https://github.com/ydflow/Trail) 和 [ResearchTrail](https://github.com/ydflow/research-trail) 中接入了两套 Harness，比较不同的执行路径。围绕 **递归自我改进（RSI）**，我正在研究如何用 CMA-ES 和离散组合搜索生成候选策略，再通过离线评测检验改进。

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="./assets/profile/agent-loop-static.svg">
    <img src="./assets/profile/agent-loop.svg" width="100%" alt="研究方向示意：记忆 → 推理 → 行动 → 评测 → 反馈 → 记忆">
  </picture>
</p>

金融研究是我做「研迹」的起点。业余时间，我也在探索 **AI 数字人** 如何保留一个人的故事、记忆和表达习惯。

🌱 我持续为腾讯 WeKnora、TeamAI、OpenViking 和 AgentScope 等开源项目贡献代码，围绕 **Agent 记忆、执行追踪、反馈机制与运行时可靠性**，探索如何让 Agent 从历史经验中持续改进。

<!-- profile:stats -->

<a href="https://github.com/search?q=is%3Apr+author%3Aydflow+is%3Amerged+-user%3Aydflow+is%3Apublic&amp;type=pullrequests"><img src="./assets/profile/merged.svg" alt="已合并 PR 178"></a>
<a href="https://github.com/search?q=is%3Apr+author%3Aydflow+is%3Amerged+-user%3Aydflow+is%3Apublic&amp;type=pullrequests"><img src="./assets/profile/repos.svg" alt="上游仓库 11"></a>
<a href="https://github.com/search?q=is%3Apr+author%3Aydflow+is%3Aopen+-user%3Aydflow+is%3Apublic&amp;type=pullrequests"><img src="./assets/profile/open.svg" alt="开放中 PR 80"></a>

腾讯 **140** · 阿里 **7** · 字节 **4** · AI 开源社区 **27**　<sub>截至 2026-12-13 · 公开上游仓库</sub>

<details>
<summary><b>📈 查看 GitHub 活跃度</b></summary>

近 90 天 · **1,561** 次贡献 · **87** 天活跃 · **178** 个上游 PR 合并

<picture>
  <source media="(prefers-reduced-motion: reduce)" srcset="./assets/profile/activity-static.svg">
  <img src="./assets/profile/activity.svg" width="100%" alt="近 90 天贡献日历与每周上游 PR 合并数">
</picture>

<sub>2026-09-15 至 2026-12-13 · 贡献数取自 [GitHub 公开日历](https://github.com/ydflow?tab=overview)。合并数按 UTC 分组，首列 6 天，其余每列 7 天。</sub>

</details>

<!-- /profile:stats -->

## 🛠️ 技术与创作工具

<p align="center">
  <img src="https://skillicons.dev/icons?i=ts,js,python,react,nodejs,vite,git,github&amp;theme=dark&amp;perline=8" width="396" alt="TypeScript, JavaScript, Python, React, Node.js, Vite, Git, GitHub">
</p>
<p align="center">
  <img src="./tech-icons/FastAPI.svg" width="43" alt="FastAPI" title="FastAPI">&nbsp;
  <img src="./tech-icons/SQLite.svg" width="43" alt="SQLite" title="SQLite">&nbsp;
  <img src="./tech-icons/Electron.svg" width="43" alt="Electron" title="Electron">&nbsp;
  <img src="./3ds-max-icon.svg" width="43" alt="3ds Max" title="3ds Max">&nbsp;
  <img src="./tech-icons/Premiere.svg" width="43" alt="Premiere Pro" title="Premiere Pro">
</p>

## 🔧 上游贡献 · 已合并

<table width="100%">
  <tr>
    <td width="50%" valign="top">
      🧠 <strong>Agent Memory · 记忆与召回</strong><br>
      区分长期记忆读取失败与无匹配结果，统一跨来源召回评分尺度，按知识域隔离 IDF 统计。<br>
      <a href="https://github.com/Tencent/WeKnora/pull/6799">WeKnora #6799</a> · <a href="https://github.com/Tencent/teamai-cli/pull/891">TeamAI #891</a> · <a href="https://github.com/Tencent/teamai-cli/pull/902">#902</a>
    </td>
    <td width="50%" valign="top">
      📊 <strong>Trace & Evaluation · 追踪与验证</strong><br>
      让 Langfuse 记录模型流式调用失败，保留验证重试时的多模态目标，修正记忆中的工具失败状态。<br>
      <a href="https://github.com/Tencent/WeKnora/pull/4875">WeKnora #4875</a> · <a href="https://github.com/agentscope-ai/agentscope/pull/2860">AgentScope #2860</a> · <a href="https://github.com/volcengine/OpenViking/pull/7774">OpenViking #7774</a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      🧬 <strong>Feedback · 反馈与知识演化</strong><br>
      限制正反馈对置信度的影响，修复知识晋升与清理的时间判断，避免负反馈误改团队投票记录。<br>
      <a href="https://github.com/Tencent/teamai-cli/pull/1256">TeamAI #1256</a> · <a href="https://github.com/Tencent/teamai-cli/pull/1778">#1778</a> · <a href="https://github.com/Tencent/teamai-cli/pull/975">#975</a>
    </td>
    <td width="50%" valign="top">
      ⚙️ <strong>Agent Runtime · 执行可靠性</strong><br>
      修复上下文压缩时的对话丢失，限制摘要失败后的回退文本长度，避免工作流重试时重复执行。<br>
      <a href="https://github.com/Tencent/WeKnora/pull/5743">WeKnora #5743</a> · <a href="https://github.com/Tencent/WeKnora/pull/4672">#4672</a> · <a href="https://github.com/Tencent/teamai-cli/pull/1992">TeamAI #1992</a>
    </td>
  </tr>
</table>

<details>
<summary>查看更多已合并的上游贡献</summary>

- **权限与安全 · [AgentScope #2883](https://github.com/agentscope-ai/agentscope/pull/2883) / [WeKnora #4773](https://github.com/Tencent/WeKnora/pull/4773) / [TeamAI #1425](https://github.com/Tencent/teamai-cli/pull/1425)** — 修复工具权限误判、知识库检索范围扩大和文件写入边界问题。
- **上下文压缩 · [WeKnora #4681](https://github.com/Tencent/WeKnora/pull/4681)** — 在压缩对话时识别模型上下文超限信号，避免接受截断的摘要。
- **MCP 与工具调用 · [AgentScope #3389](https://github.com/agentscope-ai/agentscope/pull/3389) / [Open Code Review #1770](https://github.com/alibaba/open-code-review/pull/1770) / [TeamAI #1439](https://github.com/Tencent/teamai-cli/pull/1439)** — 保留结构化工具结果，补全分页工具列表，报告未完成的注入与移除操作。
- **并发与持久化 · [WeKnora #4755](https://github.com/Tencent/WeKnora/pull/4755) / [TeamAI #961](https://github.com/Tencent/teamai-cli/pull/961)** — 修复模型并发租约竞争，以及跨进程会话日志相互覆盖的问题。
- **知识召回 · [OpenViking #5312](https://github.com/volcengine/OpenViking/pull/5312)** — 让 DSH 插件按配置排除指定知识子树。
- **工具结果反馈 · [WeKnora #4766](https://github.com/Tencent/WeKnora/pull/4766) / [Open Code Review #1773](https://github.com/alibaba/open-code-review/pull/1773)** — 保留模型拒绝文本，并在评论批次全被丢弃时明确报错。
- **Windows Hook 兼容 · [TeamAI #1451](https://github.com/Tencent/teamai-cli/pull/1451)** — 修复 CodeBuddy 内置 Hook 在 Windows IDE 的 cmd.exe 下静默失效，同时兼容 Git Bash 执行路径。
- **沙箱 API 分页 · [CubeSandbox #1830](https://github.com/TencentCloud/CubeSandbox/pull/1830)** — 为沙箱列表补上游标分页，并同步 Python、Node、Go SDK 与 Web 前端，避免客户端只读到第一页。

</details>

## 🚀 项目实践

**[Trail · 研迹（正式版）](https://github.com/ydflow/Trail)**　<sub>投资研究 · 跨会话记忆</sub><br>
本地优先的投资研究工作台。围绕同一支股票，Agent 可以在新会话中召回分析口径和待查问题，并把研究结论关联到原始证据。已发布 Windows Beta。[![M8ven Verified](https://m8ven.ai/badge/mcp/ydflow-pi-native-crm-18xtoi?variant=verified&v=c334140390afdc95a4f966bb79065c7a)](https://m8ven.ai/mcp/ydflow-pi-native-crm-18xtoi?s=readme)

**[Pi Native CRM](https://github.com/ydflow/pi-native-crm)**　<sub>工具授权 · 长任务恢复</sub><br>
面向跨境销售的团队项目。我负责 Agent 的工具授权、执行与故障恢复，让报告中的结论可追溯，对客操作需单独确认。

**[ResearchTrail · 研迹（先行版）](https://github.com/ydflow/research-trail)**　<sub>双 Harness · 离线评测</sub><br>
用自研 Python Harness 和 Pi Agent Core 对比执行路径。通过 [12 个离线案例](https://github.com/ydflow/research-trail/pull/21) 记录工具调用轨迹、保存评测基线，复现异常与恢复过程。

<details>
<summary><b>查看更多个人项目（4）</b></summary>

- **[故障智巡 · Incident Response Agent](https://github.com/ydflow/incident-response-agent)** — 线上服务故障调查与模拟处置平台；在本地受控演示中只读取证、引用证据诊断，通过审批门控与事件回放记录决策；尚未接入生产处置。
- **[剪映自动化 Skill · Reliable Edition](https://github.com/ydflow/jianying-editor-skill-reliable)** — 在 [上游项目](https://github.com/luoluoluo22/jianying-editor-skill) 基础上的可靠性增强：草稿备份、只读诊断、版本预检、媒体保真与真实 MP4 转码。
- **[AI Digital Human](https://github.com/ydflow/cyber-girlfriend-16gb)** — 支持自定义角色的逐轮语音数字人原型；串联云端语音与对话服务、本地口型和表情视频生成。
- **[日序 · 每天都有安排](https://github.com/ydflow/rixu-miniprogram-open)** — 开发中的本地优先微信原生 TypeScript 日程小程序；支持事项、日历与专注，可选 CloudBase 同步。

</details>

---

<p align="center">
  <a href="https://github.com/search?q=is%3Apr+author%3Aydflow+is%3Amerged+-user%3Aydflow+is%3Apublic&amp;type=pullrequests"><img src="./assets/profile/nav-merged.svg" width="31%" height="38" alt="已合并的上游 PR"></a>
  <a href="https://github.com/search?q=is%3Apr+author%3Aydflow+is%3Aopen+-user%3Aydflow+is%3Apublic&amp;type=pullrequests"><img src="./assets/profile/nav-open.svg" width="31%" height="38" alt="开放中的上游 PR"></a>
  <a href="mailto:m5a5@163.com"><img src="./assets/profile/nav-email.svg" width="31%" height="38" alt="联系我"></a>
</p>
