import { cloneElement, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from 'react';
import { Icon } from '../icons';
import { cx } from './cx';
import { Button } from './Button';

type DialogBase = {
  open: boolean;
  /** Called by the close button and the Esc key */
  onClose: () => void;
  title: string;
  /** Shows the window inside the page, without the grey background. Made for documentation. */
  inline?: boolean;
  className?: string;
};

/** Opens a native <dialog>: the browser keeps focus inside, closes on Esc and blocks the page behind. */
function useDialog(open: boolean, inline: boolean) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || inline) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open, inline]);
  return ref;
}

export type ModalProps = DialogBase & {
  /** XS 320, S 480, M 640, L 960 px wide */
  size?: 'xs' | 's' | 'm' | 'l';
  /** Field that stays under the title while the content scrolls, e.g. a search input */
  search?: ReactNode;
  /** Adds the Back button for popups with several steps */
  onBack?: () => void;
  backLabel?: string;
  /** One button or a ButtonGroup. Put the primary button last. */
  footer?: ReactNode;
  children?: ReactNode;
};
/** Window over the page for a focused task. The page behind is blocked until it closes. */
export function Modal({ open, onClose, title, size = 's', search, onBack, backLabel = 'Back', footer, children, inline = false, className }: ModalProps) {
  const id = useId();
  const ref = useDialog(open, inline);
  const [scrolled, setScrolled] = useState(false);
  return (
    <dialog ref={ref} className={cx('ds-modal', `ds-modal--${size}`, inline && 'is-inline', className)} aria-labelledby={id} open={inline ? open : undefined}
      onCancel={e => { e.preventDefault(); onClose(); }}>
      <div className={cx('ds-modal__head', (scrolled || !!search) && 'is-scrolled')}>
        <div className="ds-modal__row">
          <h2 className="ds-modal__title" id={id}>{title}</h2>
          <button type="button" className="ds-close" aria-label="Close" onClick={onClose}><Icon name="ui-component/ctl-close" /></button>
        </div>
        {search}
      </div>
      <div className="ds-modal__body" onScroll={e => setScrolled(e.currentTarget.scrollTop > 0)}>{children}</div>
      {(footer || onBack) && (
        <div className="ds-modal__foot">
          {onBack && <Button variant="secondary" leadingIcon={<Icon name="ui-component/ctl-arrow-left" />} onClick={onBack}>{backLabel}</Button>}
          <div className="ds-modal__actions">{footer}</div>
        </div>
      )}
    </dialog>
  );
}

export type AlertDialogProps = DialogBase & {
  /** What happens if the user continues */
  children?: ReactNode;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
};
/** Interrupts the user to confirm an important decision. */
export function AlertDialog({ open, onClose, onConfirm, title, children, confirmLabel = 'Confirm', cancelLabel = 'Cancel', inline = false, className }: AlertDialogProps) {
  const id = useId();
  const ref = useDialog(open, inline);
  return (
    <dialog ref={ref} role="alertdialog" className={cx('ds-alert', inline && 'is-inline', className)} aria-labelledby={id} aria-describedby={children ? `${id}-d` : undefined} open={inline ? open : undefined}
      onCancel={e => { e.preventDefault(); onClose(); }}>
      <div className="ds-alert__body">
        <Icon name="ui-component/field-warning" className="ds-alert__icon" />
        <div>
          <h2 className="ds-alert__title" id={id}>{title}</h2>
          {children && <div className="ds-alert__text" id={`${id}-d`}>{children}</div>}
        </div>
      </div>
      <div className="ds-alert__foot">
        <Button variant="secondary" onClick={onClose}>{cancelLabel}</Button>
        <Button onClick={onConfirm}>{confirmLabel}</Button>
      </div>
    </dialog>
  );
}

export type TooltipProps = {
  /** The element that shows the tooltip on hover and keyboard focus. It must be focusable, e.g. a button. */
  children: ReactElement<{ 'aria-describedby'?: string }>;
  content: ReactNode;
  /** S: one short hint. L: an icon and several lines. */
  size?: 's' | 'l';
  /** Side of the element where the tooltip appears */
  side?: 'top' | 'right' | 'bottom' | 'left';
  /** Icon above the text (size L) */
  icon?: ReactNode;
  /** Button label under the text */
  actionLabel?: string;
  onAction?: () => void;
  /** Keeps the tooltip visible. Made for documentation. */
  open?: boolean;
};
/** Short explanation next to an element. Opens on hover and focus, closes on Esc. */
export function Tooltip({ children, content, size = 's', side = 'top', icon, actionLabel, onAction, open }: TooltipProps) {
  const id = useId();
  const [inner, setInner] = useState(false);
  const shown = open ?? inner;
  return (
    <span className="ds-tip-wrap" onMouseEnter={() => setInner(true)} onMouseLeave={() => setInner(false)} onFocus={() => setInner(true)}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setInner(false); }}
      onKeyDown={(e: KeyboardEvent) => { if (e.key === 'Escape') setInner(false); }}>
      {cloneElement(children, { 'aria-describedby': shown ? id : undefined })}
      {shown && (
        <span className={cx('ds-tip', `ds-tip--${side}`, size === 'l' && 'ds-tip--l')}>
          <span className="ds-tip__box">
            {icon && <span className="ds-tip__icon" aria-hidden="true">{icon}</span>}
            <span className="ds-tip__text" id={id} role="tooltip">{content}</span>
            {actionLabel && <button type="button" className="ds-tip__action" onClick={onAction}>{actionLabel}</button>}
          </span>
        </span>
      )}
    </span>
  );
}

export type MenuItem = {
  id: string;
  label: string;
  icon?: string;
  disabled?: boolean;
  /** Red text for actions like Delete */
  danger?: boolean;
  /** Shows the check mark */
  selected?: boolean;
  /** Heading above this item: starts a new group */
  group?: string;
};
export type MenuProps = {
  items: MenuItem[];
  onSelect?: (id: string) => void;
  /** Called on Esc and Tab, so the parent can close the menu */
  onClose?: () => void;
  /** Accessible name */
  label?: string;
  /** Moves focus to the first item when the menu appears */
  autoFocus?: boolean;
  className?: string;
};
/** Dark list of actions that opens from a button. */
export function Menu({ items, onSelect, onClose, label = 'Actions', autoFocus = false, className }: MenuProps) {
  const root = useRef<HTMLDivElement>(null);
  const buttons = () => Array.from(root.current?.querySelectorAll<HTMLButtonElement>('button:not(:disabled)') ?? []);
  useEffect(() => { if (autoFocus) buttons()[0]?.focus(); }, [autoFocus]);
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape' || e.key === 'Tab') return onClose?.();
    const all = buttons(), i = all.indexOf(document.activeElement as HTMLButtonElement);
    const to = e.key === 'ArrowDown' ? all[(i + 1) % all.length] : e.key === 'ArrowUp' ? all[(i - 1 + all.length) % all.length] : e.key === 'Home' ? all[0] : e.key === 'End' ? all[all.length - 1] : null;
    if (to) { e.preventDefault(); to.focus(); }
  };
  const groups: Array<{ name?: string; items: MenuItem[] }> = [];
  items.forEach(it => { if (!groups.length || it.group) groups.push({ name: it.group, items: [] }); groups[groups.length - 1].items.push(it); });
  const anySelected = items.some(i => i.selected !== undefined);
  let first = true;
  return (
    <div ref={root} className={cx('ds-menu', className)} role="menu" aria-label={label} onKeyDown={onKey}>
      {groups.map((g, gi) => (
        <div key={gi} role="group" aria-label={g.name}>
          {g.name && <div className="ds-menu__group" aria-hidden="true">{g.name}</div>}
          {g.items.map(it => {
            const tab = !it.disabled && first ? 0 : -1;
            if (!it.disabled) first = false;
            return (
              <button key={it.id} type="button" role={anySelected ? 'menuitemradio' : 'menuitem'} aria-checked={anySelected ? !!it.selected : undefined} tabIndex={tab} disabled={it.disabled}
                className={cx('ds-menu__item', it.danger && 'ds-menu__item--danger', it.selected && 'is-selected')} onClick={() => onSelect?.(it.id)}>
                {it.icon && <Icon name={it.icon} />}<span>{it.label}</span>{it.selected && <Icon name="ui-16pt/check" />}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}
