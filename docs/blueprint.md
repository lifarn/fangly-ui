# 方粒首版工程蓝图（提案）

方寸之间，自由构建。

## 工程边界

建议以 pnpm workspace 联动两个同级工程。fangly-ui 开发与构建组件包，fangly-website 通过包名引入公开 API，并独立构建静态站。workspace 精确列出这两个目录。Vue 作为 peer dependency，由业务项目提供。组件使用 Vue 3 单文件组件与 TypeScript 原生实现。

## 首版范围

首版按四类覆盖 32 个组件。各组件在 [HTML 视觉样稿](../../fangly-website/design/preview.html) 中有同名预览。

- 操作与录入（12）：Button、Input、Textarea、Select、Radio、Checkbox、Switch、DatePicker、InputNumber、Slider、Form、Upload。
- 导航与结构（6）：Breadcrumb、Tabs、Dropdown、Collapse、Divider、Pagination。
- 数据展示（8）：Table、Card、Tag、Badge、Avatar、Progress、Empty、Skeleton。
- 反馈与浮层（6）：Alert、Message、Modal、Drawer、Tooltip、Spin。

官网提供安装指南、组件目录和单组件文档。每页展示可操作示例、可复制的 Vue 用法、属性、事件、插槽与键盘行为。

## 组件开发契约

src/components 按组件建目录，放实现、公开类型、入口及行为测试。src/index.ts 汇总具名导出；样式通过独立 CSS 入口提供。输入组件支持 v-model，交互组件保留原生焦点和键盘行为。网站仅使用公开入口，示例随组件改动一起验证。

## 视觉

方粒提供浅色和深色两套主题，首次访问默认浅色。浅色采用浅灰画布、白色卡片和墨黑主操作；深色使用中性炭灰表面和浅色主操作。页头支持手动切换并记住选择。背景、文本、边框、焦点和语义状态统一读取 --fl- 主题变量。数据卡使用灰阶柱形和局部渐变。桌面保留可搜索的组件目录，移动端使用折叠目录。每个组件独立展示多组用法与 HTML 样例。正文 14px，控件高 30 / 36 / 42px，卡片圆角 10px。品牌使用用户提供的原图。共享 CSS 自定义属性使用 --fl- 前缀，组件类使用 fl- 前缀；状态同时提供文字说明。

## 构建与交付

使用 Vite 构建 ESM 与静态站，vue-tsc 校验并生成库类型。发布前验证类型检查、交互测试、库和网站构建，以及在独立 Vue 工程中安装打包产物。维护文档记录新增组件、版本变更与发布步骤。包注册表和线上部署目标待实际发布时配置。

## 参考

[Naive UI Button 源码目录](https://github.com/tusen-ai/naive-ui/tree/main/src/button) 将实现、样式、示例、测试和公开入口按组件组织。方粒沿用清晰的组件边界，主题以 CSS 变量实现。

按钮的悬停反馈使用主题色值。普通按钮采用中性黑白灰，悬停填充的 RGB 三通道相等，文本按钮改变字色，语义按钮在各自色系内调整填充。悬停与按下时保持位置、尺寸和边框稳定。

## 扩展预览

在原首版范围外增加 16 个可评审组件，按现有四类组织。每项有两组独立示例，沿用目录搜索、深浅主题和 HTML 源码展示。选型以后台表单、流程与数据展示为主。

- 操作与录入：Cascader、Rate、InputTag、ColorPicker。
- 导航与结构：Steps、Segmented、Space。
- 数据展示：Tree、Timeline、Descriptions、Statistic、Result、Watermark。
- 反馈与浮层：Popover、Popconfirm、Notification。

参考目录：[Naive UI 官方组件导出](https://github.com/tusen-ai/naive-ui/blob/main/src/components.ts)、[Element Plus 中文组件总览](https://element-plus.org/zh-CN/component/overview.html)。扩展示例在本地实现，未引入第三方 UI 库。
补充预览包括 Menu、DynamicInput、Highlight 和 Ellipsis，每项各有两组示例。Menu 展示持续导航，Dropdown 展示临时操作菜单。
组件扩展增加 GradientText、Typography、AvatarGroup、List、Code、Grid、Flex、PageHeader、Affix、BackTop、Carousel 和 Transfer。每项提供两个示例，Menu 提供完整侧栏与顶部导航预览。
新增 Scrollbar、Log、Countdown、NumberAnimation，每项各有两组示例。分页、轮播、穿梭框、日历和页头返回使用同一套方向图标。
