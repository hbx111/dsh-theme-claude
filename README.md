# dsh-theme-claude

为 **DeepSeek Harness (DSH)** 打造的 **Anthropic Claude 暖纸墨韵 + iOS 26 液态玻璃**主题插件，同时支持 **DSH 正式版 / RC（`0.2.x` / `0.2.2-rc.5`）** 与 **最新阿尔法版（`0.2.3-alpha.2`+）**，并针对 **手机竖屏界面**（含 `dsh-mobile` 与原生 `<768px` 抽屉模式）做了专项适配。

## 特性概览

- **暖羊皮纸 & 暖炭黑双模调色盘**：
  - 浅色模式：`#FAF9F5` 暖纸画布、`#F3F1EA` 暖灰侧栏、`#FFFFFF` 浮起卡片与输入栏、`#1A1915` 暖墨正文字体。
  - 深色模式：`#191918` 暖炭黑画布、`#141413` 沉稳侧栏、`#242422` 浮起输入卡片、`#F2F0E9` 暖象牙文字。
  - 同步适配 Shiki 语法高亮、JSON 树、代码 Diff 与思考渐变遮罩。
- **克制的 Claude 赤陶色焦点**：
  - 仅在发送按钮、激活标签下划线、链接、引用块左饰条与焦点光环处使用 `#D97757` / `#E28566`，其余激活态保留克制的暖墨色调。
- **编辑感衬线排版**：
  - 对话欢迎页主标题与 Markdown `H1` / `H2` 自动采用衬线字体栈（`Anthropic Serif` / `Source Serif 4` / `Noto Serif CJK SC`），同时完整保留用户在 DSH 设置中调整的字号与自定义字体。
- **双通道版本兼容（正式版 + 最新阿尔法版）**：
  - 零外部 npm 运行时依赖，不锁定 `cordis` 4.1 vs 4.2-alpha 或 `schemastery` 版本。
  - `engines.dsh` 声明为 `>=0.2.0-rc.1 <1.0.0`，并通过 DSH 官方 `evaluatePluginCompatibility` 校验。
  - 通过 `ctx.theme.overrideTokens('dsh-theme-claude', tokens)` 官方接口注入，并自带无 `ctx.theme` 时的 CSS 回退。
- **手机竖屏专项适配**：
  - 严格遵守 `dsh-mobile` 皮肤兼容规范：不覆盖 `.dshm-shell` / `.frame` 的 Grid 几何规则，底板（`bg-base` / `bg-layer-1` / `sidebar-fill`）保持 100% 不透明以防抽屉透底。
  - 美化 `.dshm-drawer` 抽屉圆角与投影、`.dshm-panelBack` iOS 26 悬浮胶囊返回键、阅读模式收起胶囊、原生 `<768px` 窄屏抽屉及左上角唤醒按钮。
  - 在 `<=767px` / `<=480px` 竖屏下优化边距、用户气泡宽度、衬线标题字号、代码块/表格横向防溢出与问答卡片底部抽屉样式，并保持输入框 `>=16px` 以防止 Safari 自动放大。

## 安装方式

在需要启用主题的 DSH Profile（如 `web`）中安装：

```bash
# 从 GitHub 直接安装
dsh plugin --profile web add github:hbx111/dsh-theme-claude

# 或从本地目录安装
dsh plugin --profile web add /home/he/Documents/new/dsh-theme-claude
```

如果正在本地开发调试（软链接实时生效）：

```bash
dsh plugin --profile web add link:/home/he/Documents/new/dsh-theme-claude
```

卸载：

```bash
dsh plugin --profile web remove dsh-theme-claude
```

> 提示：若在手机端使用 `dsh-mobile` 并想临时仅在手机端关闭主题，可前往 **设置 → 通用设置 → 移动页面模块 → 管理** 中取消勾选 `dsh-theme-claude` 客户端模块（宿主仅注入极简防白屏底色，取消客户端模块即可完整还原）。

## 配置项（`cordis.patch.yml`）

插件默认启用所有特性。如需在 `~/.dsh/profiles/web/cordis.patch.yml` 中定制，请保留完整字段：

```yaml
- id: dsh-theme-claude
  name: dsh-theme-claude
  config:
    enabled: true
    editorialSerif: true
    terracottaAccent: true
    liquidGlass: true
    mobilePortraitPolish: true
    bootFlashGuard: true
    motion: true
```

也可以在浏览器控制台通过 `window.__DSH_CLAUDE_THEME__.setOptions({ editorialSerif: false })` 实时预览开关效果。

## 构建、预览与测试

```bash
# 重新构建浏览器客户端包 client.js
npm run build

# 运行兼容性、Token 契约、Host 注入、Client 加载/卸载与竖屏 CSS 测试
npm test
```

本地静态可视化预览页面位于 [preview/preview.html](preview/preview.html)，可直接用浏览器打开切换桌面端 / `dsh-mobile` 手机竖屏 / 原生抽屉竖屏及深浅色模式。
