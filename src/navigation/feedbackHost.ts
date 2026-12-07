import type { FeedbackPlacement } from './placement';

const dialogs: HTMLDialogElement[] = [];
const hosts = new Map<FeedbackPlacement, { element: HTMLElement; owners: number }>();

function feedbackParent() {
  return dialogs[dialogs.length - 1] ?? document.body;
}

export function setFeedbackDialog(dialog: HTMLDialogElement, open: boolean) {
  const index = dialogs.indexOf(dialog);
  if (open && index === -1) dialogs.push(dialog);
  else if (!open && index !== -1) dialogs.splice(index, 1);
  else return;

  const parent = feedbackParent();
  for (const { element } of hosts.values()) {
    if (element.parentElement !== parent) parent.append(element);
  }
}

export function acquireFeedbackHost(placement: FeedbackPlacement) {
  let host = hosts.get(placement);
  if (!host) {
    const element = document.createElement('div');
    element.className = 'fl-feedback-host';
    element.dataset.placement = placement;
    feedbackParent().append(element);
    host = { element, owners: 0 };
    hosts.set(placement, host);
  }
  host.owners++;
  return host.element;
}

export function releaseFeedbackHost(placement: FeedbackPlacement) {
  const host = hosts.get(placement);
  if (host && --host.owners === 0) {
    host.element.remove();
    hosts.delete(placement);
  }
}
