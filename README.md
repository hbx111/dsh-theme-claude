# dsh-theme-claude (v2.1)

为 **DeepSeek Harness (DSH)** 打造的 **Claude 暖纸墨韵主题（Absolutely 浅色 & Claude Warm 深色）**，与 `chuanban-antigravity-theme-patch` 保持一致的编辑级观感，同时支持 **DSH 正式版 / RC（`0.2.x` / `0.2.2-rc.5`）** 与 **最新阿尔法版（`0.2.3-alpha.2`+）**，并对 **手机竖屏界面**（兼容 `dsh-mobile` 与原生 `<768px` 抽屉）进行深度布局优化。

## v2.1 核心特性（Absolutely + Claude Warm 一致观感）

- **高对比暖白纸（浅色 `Absolutely`）+ 暖岩炭黑（深色 `Claude Warm`）**：
  - 浅色采用 `#FCFCFB` 主画布、`#F7F5F0` 侧栏与 `#ECE9E1` 选中项，深色采用 `#242320` 主画布、`#1B1A18` 侧栏与 `#37342E` 选中项，搭配 `#D97757` 陶土橙品牌强调色。
- **Anthropic Serif 衬线阅读排版**：
  - 优先调用 `Anthropic Serif Web`、`Noto Serif CJK SC` 与 `Anthropic Mono Web`，AI 回答正文与用户气泡呈现温润的活字阅读质感，控件保持 `Google Sans Flex` / `Sarasa UI SC` 无衬线，代码块使用等宽字体。
- **右对齐暖白描边用户气泡**：
  - 保留右对齐紧凑布局，`#F4F2EC`（深色 `#312F2A`）圆角描边胶囊，阅读清晰利落。
- **标志性 2px 陶土蜡封描边输入框与圆形陶土发送键**：
  - 常态 `#DFAC98` / 悬停 `#CC876E` / 聚焦 `#A64229`（深色 `#6E4436` → `#965944` → `#D97757`）2px 单层描边输入框，搭配 `9999px` 圆形陶土橙发送/停止键。
- **克制扁平侧栏、干练顶栏下划线与 Claude Spark 星芒标识**：
  - 扁平透明描边 `+ 新建会话` 按钮、无喧宾夺主的侧栏选中底色、干练顶栏下划线标签与 12 芒 Claude Spark 图标。
- **手机竖屏专项重构（`dsh-mobile` & 原生窄屏）**：
  - 严格遵守 `dsh-mobile` 皮肤兼容规范：不篡改 `.dshm-shell` / `.frame` 的 Grid 几何与高度，`bg-base` / `bg-layer-1` / `sidebar-fill` 保持 100% 不透明以防抽屉透底。
  - 美化 `.dshm-drawer` 抽屉圆角与投影、`.dshm-panelBack` 悬浮胶囊返回键、阅读模式收起胶囊、右对齐窄屏气泡（最大宽度 88%）、顶部抓手条底部弹窗与防横向溢出，并在粗指针下保留 `>=16px` 输入框防 Safari 自动放大。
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
