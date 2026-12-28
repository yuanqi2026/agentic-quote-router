# 2 分钟真人演示脚本

录制要求：真人出镜或至少真人声音讲解；使用公开站点 `https://yuanqi2026.github.io/agentic-quote-router/`。不要展示 API key、邮箱密码或其他私密信息。

## 0:00-0:20 问题

“这是 Agentic Quote Router。客户提出一次清洁、暖通或水管服务需求时，网站会把需求交给多个 provider agents，并把结果整理成可比较的报价。”

## 0:20-0:45 提交请求

打开首页，选择 `Cleaning`，填写一个邮编和服务时间，点击运行演示请求。

“这里的请求会先被规范化，再交给三个独立的模拟 provider agents。”

## 0:45-1:10 比较报价

展示三张报价卡片，点击比较或按价格/时间查看结果。

“用户可以同时看到总价、可预约时间、服务说明和 provider 标识，不必在多个网站之间来回复制信息。”

## 1:10-1:35 Website actions

展示 assistant 面板里的 `4 website actions connected` 和 action 名称：`get_quote_state`、`request_quotes`、`compare_quotes`、`book_provider`。

“这些 actions 直接绑定页面状态。报价查询和比较可以直接执行；预约属于不可逆操作，必须先让用户确认。”

## 1:35-1:52 公开协议文件

打开浏览器地址栏输入：

`https://yuanqi2026.github.io/agentic-quote-router/agent-manifest.json`

再打开：

`https://yuanqi2026.github.io/agentic-quote-router/quote_router.network.json`

“这是公开的 agent manifest 和 network JSON，runtime 也随仓库公开部署。”

## 1:52-2:00 结束

“Quote Router 的目标是让代理能够发现服务网络、并行收集报价、比较结果，再在真正产生外部影响前保留用户确认边界。谢谢。”

