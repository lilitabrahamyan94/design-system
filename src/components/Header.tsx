import type { ReactNode } from 'react';
import { Icon } from '../icons';
import { cx } from './cx';

const initials = (name: string) => name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase();
const tint = (name: string) => [...name].reduce((n, c) => n + c.charCodeAt(0), 0) % 4;

export type AvatarProps = {
  /** Full name. Gives the initials and the accessible name. Leave it empty for an unknown user. */
  name?: string;
  /** Photo. Replaces the initials. */
  src?: string;
  /** M = 32px (header), S = 24px (lists and groups) */
  size?: 'm' | 's';
  className?: string;
};
/** Picture or initials of a person. */
export function Avatar({ name, src, size = 's', className }: AvatarProps) {
  return (
    <span className={cx('ds-avatar', `ds-avatar--${size}`, name && !src ? `ds-avatar--tint-${tint(name)}` : undefined, className)} role="img" aria-label={name ?? 'Unknown user'} title={name}>
      {src ? <img src={src} alt="" /> : name ? <span aria-hidden="true">{initials(name)}</span> : <Icon name="ui-24pt/account" />}
    </span>
  );
}

export type AvatarGroupProps = {
  people: Array<Pick<AvatarProps, 'name' | 'src'>>;
  /** How many to show before "+N" */
  max?: number;
  label?: string;
  className?: string;
};
/** Overlapping avatars of the people who share something. */
export function AvatarGroup({ people, max = 3, label = 'People', className }: AvatarGroupProps) {
  const rest = people.slice(max);
  return (
    <span className={cx('ds-avatars', className)} role="group" aria-label={label}>
      {people.slice(0, max).map((p, i) => <Avatar key={i} {...p} />)}
      {rest.length > 0 && <span className="ds-avatar ds-avatar--s ds-avatar--more" role="img" aria-label={`${rest.length} more`} title={rest.map(p => p.name).join(', ')}><span aria-hidden="true">+{rest.length}</span></span>}
    </span>
  );
}

export type NavItem = { id: string; label: string; href?: string };
export type HeaderProps = {
  /** Your logo: an <img> or an <svg> */
  logo?: ReactNode;
  /** Name of the current application */
  appName?: string;
  /** Up to 10 menu items */
  items?: NavItem[];
  /** Id of the open section */
  current?: string;
  onNavigate?: (id: string) => void;
  /** Shows the button that opens the list of all applications */
  onAppsClick?: () => void;
  /** Shows the help button */
  onHelpClick?: () => void;
  /** Signed-in person */
  user?: { name?: string; src?: string };
  /** Hides the name and leaves only the avatar, for narrow screens */
  compactUser?: boolean;
  onUserClick?: () => void;
  className?: string;
};
/** Main bar of the application: logo, sections, help and account. */
export function Header({ logo, appName, items = [], current, onNavigate, onAppsClick, onHelpClick, user, compactUser = false, onUserClick, className }: HeaderProps) {
  return (
    <header className={cx('ds-header', className)}>
      <div className="ds-header__brand">
        {onAppsClick && <button type="button" className="ds-header__btn" aria-label="All applications" onClick={onAppsClick}><Icon name="ui-32pt/all-solutions" /></button>}
        {logo && <span className="ds-header__logo">{logo}</span>}
        {logo && appName && <span className="ds-header__divider" aria-hidden="true" />}
        {appName && <span className="ds-header__app">{appName}</span>}
      </div>
      {items.length > 0 && (
        <nav className="ds-header__nav" aria-label="Main">
          {items.map(i => {
            const p = { className: 'ds-header__item', 'aria-current': i.id === current ? ('page' as const) : undefined, onClick: () => onNavigate?.(i.id) };
            return i.href ? <a key={i.id} href={i.href} {...p}>{i.label}</a> : <button key={i.id} type="button" {...p}>{i.label}</button>;
          })}
        </nav>
      )}
      <div className="ds-header__account">
        {onHelpClick && <button type="button" className="ds-header__btn" aria-label="Help" onClick={onHelpClick}><Icon name="ui-16pt/faq" /></button>}
        {user && (
          <button type="button" className="ds-header__user" aria-label={`Account: ${user.name ?? 'unknown user'}`} onClick={onUserClick}>
            {!compactUser && user.name && <span>{user.name}</span>}<Avatar size="m" {...user} />
          </button>
        )}
      </div>
    </header>
  );
}

export type PageHeaderProps = {
  title: string;
  /** Line under the title, e.g. a link to the parent page */
  subtitle?: ReactNode;
  /** Shows the back button */
  onBack?: () => void;
  backLabel?: string;
  /** Page actions: secondary buttons in a ButtonGroup */
  actions?: ReactNode;
  className?: string;
};
/** Title of the current page with a way back and the page actions. Sits under the Header. */
export function PageHeader({ title, subtitle, onBack, backLabel = 'Back', actions, className }: PageHeaderProps) {
  return (
    <div className={cx('ds-page-header', className)}>
      {onBack && <button type="button" className="ds-page-header__back" aria-label={backLabel} onClick={onBack}><Icon name="ui-16pt/arrow-rightward" /></button>}
      <div className="ds-page-header__text">
        <h1 className="ds-page-header__title" title={title}>{title}</h1>
        {subtitle && <div className="ds-page-header__sub">{subtitle}</div>}
      </div>
      {actions && <div className="ds-page-header__actions">{actions}</div>}
    </div>
  );
}
