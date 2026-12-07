import { h, inject, render, type App, type InjectionKey } from 'vue';
import Toast from './navigation/Toast.vue';
import { useFanglyLocale } from './locale';

import type { FeedbackPlacement } from './navigation/placement';
export type { FeedbackPlacement } from './navigation/placement';

export type FeedbackType = 'info' | 'success' | 'warning' | 'error';
export interface FeedbackOptions {
  closeLabel?: string | (() => string);
  placement?: FeedbackPlacement;
  closable?: boolean;
  showIcon?: boolean;
  duration?: number;
  onClose?: () => void;
}
export interface NoticeOptions extends FeedbackOptions {
  title: string;
  content: string;
  type?: FeedbackType;
}
export interface FeedbackHandle {
  close(): void;
}

function createService() {
  const active = new Set<() => void>();

  function show(
    content: string,
    type: FeedbackType,
    options: FeedbackOptions,
    title?: string,
  ): FeedbackHandle {
    if (typeof document === 'undefined') return { close() {} };
    const container = document.createElement('div');
    function close() {
      if (!active.delete(close)) return;
      render(null, container);
      options.onClose?.();
    }
    active.add(close);
    // Toast teleports to the same stack used by declarative messages.
    render(
      h(
        Toast,
        {
          modelValue: true,
          type,
          title,
          notification: title !== undefined,
          duration: options.duration ?? (title === undefined ? 3000 : 5000),
          placement: options.placement,
          closable: options.closable ?? true,
          showIcon: options.showIcon ?? true,
          closeLabel: options.closeLabel,
          onClose: close,
        },
        () => content,
      ),
      container,
    );
    return { close };
  }
  function messageOf(type: FeedbackType) {
    return (content: string, options: FeedbackOptions = {}) => show(content, type, options);
  }
  return {
    message: {
      info: messageOf('info'),
      success: messageOf('success'),
      warning: messageOf('warning'),
      error: messageOf('error'),
    },
    notification: {
      open(options: NoticeOptions) {
        return show(options.content, options.type ?? 'info', options, options.title);
      },
    },
    closeAll() {
      for (const close of [...active]) close();
    },
  };
}

type Feedback = ReturnType<typeof createService>;
const key: InjectionKey<Feedback> = Symbol('fangly-feedback');
export const feedback = createService();
export const { message, notification } = feedback;

export const feedbackPlugin = {
  install(app: App) {
    const service = createService();
    app.provide(key, service);
    app.onUnmount(service.closeAll);
  },
};
export function useMessage() {
  const service = inject(key, feedback).message;
  const { t } = useFanglyLocale();
  function localized(type: FeedbackType) {
    return (content: string, options?: FeedbackOptions) =>
      service[type](content, { closeLabel: () => t('关闭提示'), ...options });
  }
  return {
    info: localized('info'),
    success: localized('success'),
    warning: localized('warning'),
    error: localized('error'),
  };
}
export function useNotification() {
  const service = inject(key, feedback).notification;
  const { t } = useFanglyLocale();
  return {
    open(options: NoticeOptions) {
      return service.open({ closeLabel: () => t('关闭提示'), ...options });
    },
  };
}
