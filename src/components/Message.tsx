import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from '../icons';
import { cx } from './cx';

export type MessageTone = 'info' | 'success' | 'warning' | 'error';
const ICON: Record<MessageTone, string> = { info: 'ui-component/field-info', success: 'ui-component/field-success', warning: 'ui-component/field-warning', error: 'ui-component/field-error' };
const SPOKEN: Record<MessageTone, string> = { info: 'Information', success: 'Success', warning: 'Warning', error: 'Error' };

export type ToastProps = {
  type?: MessageTone;
  title: string;
  /** More detail. It can take several lines. */
  children?: ReactNode;
  /** Replaces the type icon, e.g. a file icon for a finished download */
  icon?: ReactNode;
  /** Shows the close button */
  onClose?: () => void;
  /** Closes by itself after this many milliseconds. The timer stops while the pointer or focus is on the toast. */
  duration?: number;
  className?: string;
};
/** Short message that confirms a change and then goes away. */
export function Toast({ type = 'success', title, children, icon, onClose, duration, className }: ToastProps) {
  const [paused, setPaused] = useState(false);
  const close = useRef(onClose);
  close.current = onClose;
  useEffect(() => {
    if (!duration || paused) return;
    const t = setTimeout(() => close.current?.(), duration);
    return () => clearTimeout(t);
  }, [duration, paused]);
  return (
    <div className={cx('ds-toast', className)} role={type === 'error' ? 'alert' : 'status'}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {icon ? <span className="ds-toast__icon" aria-hidden="true">{icon}</span> : <Icon name={ICON[type]} label={SPOKEN[type]} className={cx('ds-toast__icon', `ds-tone--${type}`)} />}
      <div className="ds-toast__text">
        <p className="ds-toast__title">{title}</p>
        {children && <div className="ds-toast__sub">{children}</div>}
      </div>
      {onClose && <button type="button" className="ds-close" aria-label={`Close: ${title}`} onClick={onClose}><Icon name="ui-component/ctl-close" /></button>}
    </div>
  );
}

/** Keeps toasts stacked in the top right corner, above the page. */
export function ToastRegion({ children, label = 'Notifications' }: { children?: ReactNode; label?: string }) {
  return <div className="ds-toast-region" role="region" aria-label={label}>{children}</div>;
}

export type NotificationProps = {
  type?: MessageTone;
  /** The message */
  children: ReactNode;
  /** Small secondary buttons under the message */
  actions?: ReactNode;
  className?: string;
};
/** Message that stays on the page until the situation changes. */
export function Notification({ type = 'info', children, actions, className }: NotificationProps) {
  return (
    <div className={cx('ds-note', `ds-note--${type}`, className)} role={type === 'error' || type === 'warning' ? 'alert' : 'status'}>
      <Icon name={ICON[type]} label={SPOKEN[type]} className={cx('ds-note__icon', `ds-tone--${type}`)} />
      <div className="ds-note__body">
        <div className="ds-note__text">{children}</div>
        {actions && <div className="ds-note__actions">{actions}</div>}
      </div>
    </div>
  );
}

export type LoaderProps = {
  /** 0 to 100. Leave it out when the time is unknown: the bar then moves. */
  value?: number;
  /** What is loading, for screen readers */
  label?: string;
  className?: string;
};
/** Thin progress line for the top of a page, card or popup. */
export function Loader({ value, label = 'Loading', className }: LoaderProps) {
  return (
    <div className={cx('ds-loader', value === undefined && 'ds-loader--moving', className)} role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
      <span style={value === undefined ? undefined : { width: `${Math.min(100, Math.max(0, value))}%` }} />
    </div>
  );
}
