import { computed, inject, provide, toValue, type InjectionKey, type MaybeRefOrGetter, type Ref } from 'vue';

export type FanglyLocale = 'zh-CN' | 'en-US';
const key: InjectionKey<Readonly<Ref<FanglyLocale>>> = Symbol('fangly-locale');

export function provideFanglyLocale(locale: MaybeRefOrGetter<FanglyLocale>) {
  provide(
    key,
    computed(() => toValue(locale)),
  );
}

const english = {
  关闭提示: 'Dismiss',
  回到顶部: 'Back to top',
  面包屑: 'Breadcrumb',
  '第 {0} 级': 'Level {0}',
  请选择: 'Select an option',
  '查看另外 {0} 位成员': 'View {0} more members',
  在线: 'Online',
  选择颜色: 'Choose a color',
  '选择 {0}': 'Select {0}',
  标签页: 'Tabs',
  选择项目: 'Select an item',
  请选择日期: 'Select a date',
  上一年: 'Previous year',
  上个月: 'Previous month',
  下一年: 'Next year',
  下个月: 'Next month',
  清除: 'Clear',
  本月: 'This month',
  今天: 'Today',
  关闭: 'Close',
  条目: 'Item',
  添加一项: 'Add item',
  '移除{0}{1}': 'Remove {0} {1}',
  移除: 'Remove',
  更多操作: 'More actions',
  隐藏: 'Hide',
  显示: 'Show',
  代码: 'Code',
  轮播: 'Carousel',
  上一张: 'Previous slide',
  下一张: 'Next slide',
  收起全文: 'Show less',
  展开全文: 'Read more',
  暂停: 'Pause',
  继续: 'Resume',
  开始: 'Start',
  重置: 'Reset',
  暂无数据: 'No data',
  导航菜单: 'Navigation menu',
  标签: 'Tags',
  '输入后按 Enter': 'Type and press Enter',
  已存在相同标签: 'This tag already exists',
  标签数量已达上限: 'Tag limit reached',
  '已添加 {0}': 'Added {0}',
  '已移除 {0}': 'Removed {0}',
  '移除 {0}': 'Remove {0}',
  活动热力图: 'Activity heatmap',
  次: 'events',
  未采集: 'No data collected',
  '正在载入活动…': 'Loading activity…',
  '每日活动（{0}）': 'Daily activity ({0})',
  数值强度从低到高: 'Activity intensity from low to high',
  少: 'Less',
  多: 'More',
  起始日期无效: 'Invalid start date',
  评分: 'Rating',
  '{0} 星': '{0} stars',
  分页: 'Pagination',
  上一页: 'Previous page',
  '第 {0} 页': 'Page {0}',
  下一页: 'Next page',
  暂无选项: 'No options',
  删除: 'Delete',
  确认: 'Confirm',
  取消: 'Cancel',
  播放变化: 'Play animation',
  查看详情: 'View details',
  任务日志: 'Task log',
  暂无记录: 'No entries',
  滚动内容: 'Scrollable content',
  选择文件: 'Choose files',
  尚未选择文件: 'No files selected',
  可添加: 'Available',
  已选择: 'Selected',
  添加所选项: 'Add selected items',
  移回所选项: 'Move selected items back',
  完成进度: 'Progress',
  内容加载中: 'Loading content',
  加载中: 'Loading',
  移除标签: 'Remove tag',
  内部资料: 'Internal use only',
  '、': ', ',
} as const;

export function useFanglyLocale() {
  const locale = inject(
    key,
    computed<FanglyLocale>(() => 'zh-CN'),
  );
  function t(message: keyof typeof english, ...values: (string | number)[]) {
    const text = locale.value === 'en-US' ? english[message] : message;
    return text.replace(/\{(\d+)\}/g, (_, index) => String(values[Number(index)]));
  }
  function formatDate(date: Date, options: Intl.DateTimeFormatOptions) {
    return new Intl.DateTimeFormat(locale.value, options).format(date);
  }
  function formatNumber(value: number, precision?: number) {
    const digits = precision == null ? undefined : Math.min(20, Math.max(0, Math.trunc(precision) || 0));
    return new Intl.NumberFormat(locale.value, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits ?? 20,
    }).format(value);
  }
  return { locale, t, formatDate, formatNumber };
}
