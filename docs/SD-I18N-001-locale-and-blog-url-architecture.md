# Samiyah Digital · 全站语言与博客网址架构 V1

## 用户确认的总体原则
- 网站保持统一导航：Home | Services | Industries | Projects | Blog | About；右侧是语言搜索选择和 Start a Project。
- 已确定主色：#0B1023、#FFFFFF、#4967F5。所有页面（含 Blog）沿用统一品牌系统。
- 目标地区：东南亚、南亚，**不以印度为目标市场**；可按国家搜索语言。英文为原始正文。
- 选择国家语言后，在网站内部跨页面浏览时保持用户选择；页眉选择器显示当前语言。
- 不允许以简单语言菜单或机器翻译伪称已完成本地化 SEO 页面。

## 现阶段实际已接入的工作逻辑
- 新增共用客户端脚本：`/assets/site-locale.js`。
- 首页、/about/ 和 /blog/ 加载统一状态控制器，localStorage 中以 `sd-selected-language` 保存选项；跳转同站其他页面时恢复选择并尝试重新调用已安装的 GTranslate 客户端。
- 第三方翻译功能受网络、语种支持及服务政策影响，无法启动时页面继续显示英文并提示，不能将其当作可靠的、已核准的全文翻译。
- 用户回到英文时清除网站翻译 cookie。英文页面是唯一当前确认已发布的内容版本。

## 博客命名（不要 article 作为固定目录名）
**每一篇博客详情页的网址，直接使用这篇博客标题派生的独立英文 slug。**

- 博客列表：`/blog/`
- 博客详情：`/blog/<blog-title-slug>/`
- 例如标题 “How AI Helps Manufacturers Reduce Downtime” → `/blog/how-ai-helps-manufacturers-reduce-downtime/`。
- `<blog-title-slug>` 是占位说明，**不是必须包含 article 的实际路径**。不使用 `/blog/article/<slug>/`、`/blog/article-name/` 作为统一模板路由。
- 规则：英文小写、a-z/0-9/连字符、无重复连字符、不可重复；每篇博客 slug 固定，改标题不自动更改已有 URL；如确需变更应设置 301 跳转。
- `blog/posts.json` 的 `slug` 字段与实际文章目录完全一致；只有审核通过且真实存在、HTTP 200 的内容才加入索引。博客标题显示完整真实标题，不展示 “article” 这类占位词。

## 正式本地化 SEO 路由（未来接入，不代表已创建）
初期应先保证英文文章真实上线。多语言经审核后可采用同一文章的多语言变体，例如：
- 英文：`/blog/how-ai-helps-manufacturers-reduce-downtime/`（现有英文基线路由）
- 孟加拉语：`/bn/blog/how-ai-helps-manufacturers-reduce-downtime/`
- 泰语：`/th/blog/how-ai-helps-manufacturers-reduce-downtime/`

这里保持**同一个语义文章 ID/稳定英文 slug**，标题及正文翻译成对应语言；如果将来确定语言专属 slug，需要维护明确的翻译关联与 301。
首页、Services、Industries、Projects、About、Blog 列表和博客详情同样必须使用统一页面注册表/翻译关联关系。只有该语言的真实 HTML 页面存在时才显示该语言的可索引 URL；缺少翻译时优先回退英文，不返回假 200/空页面。
经审核的语言页面需要对应独立 canonical、`html lang`、OG、Article/Blog JSON-LD、XML sitemap 和双向 `hreflang`（仅声明真实存在的翻译页面）。机器翻译视图不等同于独立可收录页面。

## 未来发布自动化接线
1. 根据实际客户搜索需求和国家市场研究关键词。
2. 选择博客标题，计算全站唯一的固定 slug；创建草稿与语言关联主键。
3. 内容来源核验，AI 辅助写作，人工批准发布；翻译及编辑审校分别设闸门。
4. 发布英文 HTML /blog/<slug>/，并更新博客索引和站点地图；读回 200/Meta/Canonical/内链/JSON-LD。
5. 可用的本地语言经审核后生成真实 HTML 页面及 hreflang；不可用语言不伪造可访问 URL。
6. 提交/检查 Google Search Console 收录与 GA4/GSC 自然搜索指标，按数据优化内容；不保证 Google 收录或流量结果。

## 本次建设状态
已实现统一语言选择状态与同步的 Blog 页面逻辑，确立博客标题 slug 规范；未完成服务/行业详情页、文章正式生成、人工校对后的多语言静态页面、国际化路由以及自动化发布流水线。
