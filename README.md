# dsh-theme-claude (v2.0)

为 **DeepSeek Harness (DSH)** 打造的 **Claude Desktop + iOS 26 液态玻璃** 结构级主题重构插件，同时支持 **DSH 正式版 / RC（`0.2.x` / `0.2.2-rc.5`）** 与 **最新阿尔法版（`0.2.3-alpha.2`+）**，并对 **手机竖屏界面**（兼容 `dsh-mobile` 与原生 `<768px` 抽屉）进行深度布局优化。

## v2.0 结构级特性（Structure > Recolor）

- **Claude 标志性排版对比（Serif 回答 + Sans 界面）**：
  - 优先调用 `Anthropic Serif Web`、`Source Serif 4`、`Noto Serif CJK SC` 与 `Anthropic Mono Web`，AI 正文回复（`[data-chat-group-part="response"]`）呈现温润的杂志级衬线阅读体验，而侧栏、顶栏、思考卡片、工具行与用户提示保持干练无衬线，代码块使用等宽字体。
- **Claude Spark 星芒品牌替换与 Hero 重排**：
  - 自动以 SVG 赤陶星芒替换默认鲸鱼徽标（侧栏收起态、侧栏展开态、Hero 欢迎页与流式生成指示器），并将欢迎页重构为居中叠放的衬线问候 + 暖杏光晕。
- **左对齐用户提示卡片与章节节奏**：
  - 将对话流中的用户消息切换为 **Claude 左对齐暖石提示卡片**，扩大轮次间距，聚焦自然纵向阅读动线。
- **信纸感输入栏与圆角方形赤陶发送键**：
  - 浮起双层暖光阴影输入卡，聚焦时亮起赤陶焦点光环；发送/停止按钮重构为 Claude 标志性的 **圆角方形（`10px` radius）赤陶按钮**。
- **分段胶囊顶栏、赤陶“新建对话”与折叠思考羊皮纸卡片**：
  - 顶栏采用磨砂玻璃质感，视图切换重构为 iOS 26 / Claude **分段胶囊标签栏**；侧栏新建按钮使用赤陶淡底胶囊；折叠思考行重塑为带左引导线的暖色羊皮纸卡片；Markdown 引用块、代码卡片与表格同步精修。
- **手机竖屏专项重构（`dsh-mobile` & 原生窄屏）**：
  - 严格遵守 `dsh-mobile` 皮肤兼容规范：不篡改 `.dshm-shell` / `.frame` 的 Grid 几何与高度，`bg-base` / `bg-layer-1` / `sidebar-fill` 保持 100% 不透明以防抽屉透底。
  - 美化 `.dshm-drawer` 抽屉大圆角与投影、`.dshm-panelBack` 悬浮胶囊返回键、阅读模式收起胶囊、左对齐窄屏提示卡片、顶部抓手条 iOS 底部弹窗与防横向溢出，并在粗指针下保留 `>=16px` 输入框防 Safari 自动放大。
- **正式版 + 最新阿尔法版双通道兼容**：
  - 零外部 npm 运行时依赖，`engines.dsh` 声明为 `>=0.2.0-rc.1 <1.0.0`，经 `@deepseek-ai/dsh-app-boot` 校验通过 `0.2.0` / `0.2.2-rc.5` / `0.2.3-alpha.2`。

## 安装方式

```bash
# 从 GitHub 直接安装
dsh plugin --profile web add github:hbx111/dsh-theme-claude

# 或从本地目录安装（开发调试）
dsh plugin --profile web add /home/he/Documents/new/dsh-theme-claude
```

## 配置项（`cordis.patch.yml`）

```yaml
- id: dsh-theme-claude
  name: dsh-theme-claude
  config:
    enabled: true
    editorialSerif: true
    claudeSerifProse: true
    claudeLayout: true
    terracottaAccent: true
    liquidGlass: true
    mobilePortraitPolish: true
    bootFlashGuard: true
    motion: true
```

浏览器控制台可随时用 `window.__DSH_CLAUDE_THEME__.setOptions({ claudeSerifProse: false })` 等命令实时切换各开关。

## 构建、预览与测试

```bash
npm run build
npm test
```

打开 [preview/preview.html](preview/preview.html) 可离线预览桌面端、`dsh-mobile` 竖屏与原生窄屏效果。
