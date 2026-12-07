# Fangly UI · 方粒

面向 Vue 3 的 TypeScript 组件库，以黑白灰为界面底色，提供表单录入、导航、数据展示和操作反馈组件。浅色与深色主题共用同一套组件 API，内置文案支持简体中文和英语。

[快速开始](#快速开始) · [按需引入](#按需引入) · [主题与语言](#主题与语言) · [本地开发与贡献](#本地开发与贡献)

## 快速开始

在使用 Vue `^3.5.0` 的应用中，从 npm 安装 Fangly UI：

```sh
pnpm add @lifarn/fangly-ui
```

从本地源码试用时，在组件库目录先生成安装包：

```sh
pnpm install --frozen-lockfile
pnpm pack:npm
```

打包命令会先构建组件和类型声明。然后进入自己的 Vue 应用，安装刚生成的文件。下面以两个项目同级、组件库版本为 `1.0.1` 为例：

```sh
pnpm add ../fangly-ui/lifarn-fangly-ui-1.0.1.tgz
```

在应用入口 `main.ts` 引入一次组件样式：

```ts
import '@lifarn/fangly-ui/style.css';
```

将下面的示例放入 `App.vue`，点击按钮即可看到一条成功提示：

```vue
<script setup lang="ts">
import { FlButton } from '@lifarn/fangly-ui';
import { message } from '@lifarn/fangly-ui/feedback';

function greet() {
  message.success('欢迎使用方粒');
}
</script>

<template>
  <FlButton variant="primary" @click="greet">显示提示</FlButton>
</template>
```

## 组件一览

| 使用场景       | 代表组件                                                   |
| -------------- | ---------------------------------------------------------- |
| 录入和提交表单 | `FlButton`、`FlForm`、`FlDatePicker`                       |
| 组织页面和导航 | `FlMenu`、`FlTabs`、`FlBreadcrumb`、`FlPagination`         |
| 浏览和比较数据 | `FlTable`、`FlTree`、`FlHeatmap`                           |
| 反馈操作结果   | `message` 显示短提示，`notification.open` 显示带标题的通知 |

按分类可导入以下组件。

- **表单与控件**（`controls`） `FlButton`、`FlInput`、`FlTextarea`、`FlSelect`、`FlRadio`、`FlCheckbox`、`FlSwitch`、`FlDatePicker`、`FlInputNumber`、`FlSlider`、`FlForm`、`FlUpload`、`FlCascader`、`FlRate`、`FlInputTag`、`FlColorPicker`、`FlDynamicInput`、`FlTransfer`。
- **导航与布局**（`navigation`） `FlBreadcrumb`、`FlTabs`、`FlDropdown`、`FlCollapse`、`FlDivider`、`FlPagination`、`FlSteps`、`FlSegmented`、`FlSpace`、`FlMenu`、`FlGrid`、`FlFlex`、`FlPageHeader`、`FlAffix`、`FlBackTop`、`FlScrollbar`、`FlAlert`、`FlMessage`、`FlModal`、`FlDrawer`、`FlTooltip`、`FlSpin`、`FlPopover`、`FlPopconfirm`、`FlNotification`。
- **数据展示**（`display`） `FlTable`、`FlCard`、`FlTag`、`FlBadge`、`FlAvatar`、`FlProgress`、`FlHeatmap`、`FlEmpty`、`FlSkeleton`、`FlTree`、`FlTimeline`、`FlDescriptions`、`FlStatistic`、`FlResult`、`FlWatermark`、`FlHighlight`、`FlEllipsis`、`FlGradientText`、`FlTypography`、`FlAvatarGroup`、`FlList`、`FlCode`、`FlCarousel`、`FlLog`、`FlCountdown`、`FlNumberAnimation`。

## 按需引入

少量组件可直接在单文件组件中按名称导入，也可以使用组件子路径。子路径提供默认导出：

```ts
import { FlDatePicker, FlTable } from '@lifarn/fangly-ui';
import FlButton from '@lifarn/fangly-ui/controls/Button';
```

在 Vite 项目中，若希望直接在模板中使用 `<FlButton>` 等组件，可安装 `pnpm add -D unplugin-vue-components`，在现有插件列表中加入 Fangly 的解析器：

```ts
// vite.config.ts
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { FanglyResolver } from '@lifarn/fangly-ui/resolver';

export default defineConfig({
  plugins: [vue(), Components({ resolvers: [FanglyResolver()] })],
});
```

解析器会为匹配的组件引入对应 JS 入口，并加载组件库共用的样式表。

## 主题与语言

默认主题为浅色。在网页根元素上设置 `data-theme="dark"` 即可切换深色，移除该属性可恢复浅色。要调整应用配色，可在组件样式之后覆盖[主题变量](./src/theme.css)。

```ts
document.documentElement.dataset.theme = 'dark';
```

组件默认使用简体中文。在父组件的 `setup` 中调用 `provideFanglyLocale`，子组件的内置文案和日期、数字格式会跟随语言设置更新：

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { FlDatePicker, provideFanglyLocale, type FanglyLocale } from '@lifarn/fangly-ui';

const locale = ref<FanglyLocale>('en-US');
provideFanglyLocale(locale);
</script>

<template>
  <FlDatePicker />
</template>
```

## 本地开发与贡献

组件库是独立仓库。开发环境使用 Node.js 22.12 或更高的 22.x 版本，以及 pnpm 9.15.2。开发依赖锁定 Vue 3.5.0，以最低支持版本生成类型声明。在仓库根目录运行：

| 命令                             | 用途                                                   |
| -------------------------------- | ------------------------------------------------------ |
| `pnpm install --frozen-lockfile` | 按锁文件安装开发依赖并启用 Git 钩子                    |
| `pnpm check`                     | 运行 Biome、Prettier 格式检查和 Vue 类型检查           |
| `pnpm format`                    | 按项目规范格式化文件                                   |
| `pnpm build`                     | 将 ES 模块、CSS 和类型声明输出到 `dist/`               |
| `pnpm test:package`              | 构建并检查安装包的公开入口、文档链接和 TypeScript 类型 |
| `pnpm test:browser`              | 运行浏览器交互回归测试                                 |
| `pnpm pack:npm`                  | 构建并生成可供其他项目安装的 `.tgz` 文件               |
| `pnpm test:consumer`             | 将刚打出的包安装到独立 Vue 项目，验证类型、构建和交互  |

发布前依次运行 `pnpm check`、`pnpm test:package`、`pnpm test:browser`、`pnpm pack:npm` 和 `pnpm test:consumer`。消费端测试使用同一份压缩包，分别安装 Vue 3.5.0、3.5.13 和 3.5.47，需要访问 npm 注册表。浏览器测试默认使用 Microsoft Edge，可通过 `FANGLY_BROWSER` 指定其他已安装的 Chromium 浏览器通道。

要浏览交互示例，将文档站仓库 `fangly-website` 与本仓库并排放置。在组件库执行 `pnpm build`，然后进入文档站运行 `pnpm install --frozen-lockfile` 和 `pnpm dev`。打开终端输出的地址即可查看组件示例、源码和 API 表。

新增组件时，在对应分类的 `index.ts` 导出组件，并在文档站补充用法示例。提交前运行 `pnpm check`；Git 钩子会检查暂存文件、项目类型和提交说明。提交说明采用 Conventional Commits，例如 `fix(ui): 修复日期选择器的键盘焦点`。反馈问题时请附上组件库和 Vue 版本、复现代码、预期结果与实际表现。

## 许可证

Fangly UI 采用 [MIT 许可证](./LICENSE)。代码高亮组件随包分发 highlight.js，其 BSD 3-Clause 许可证见[第三方声明](./THIRD-PARTY-NOTICES.txt)。
