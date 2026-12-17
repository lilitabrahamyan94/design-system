import { useId, useState, type ReactNode } from 'react';
import { Icon } from '../icons';
import { cx } from './cx';

export type EmptyStateProps = {
  /** What is missing, e.g. "No data" */
  title?: string;
  /** What the user can do about it */
  hint?: ReactNode;
  className?: string;
};
/** Shows that everything has loaded, but there is nothing to display. */
export function EmptyState({ title = 'No data', hint, className }: EmptyStateProps) {
  return (
    <div className={cx('ds-empty', className)}>
      <Icon name="ui-16pt/data" className="ds-empty__icon" />
      <p className="ds-empty__title">{title}</p>
      {hint && <p className="ds-empty__hint">{hint}</p>}
    </div>
  );
}

export type CardProps = {
  /** Primary: a page section. Secondary: a data container inside a section. Conversational: an AI answer. */
  variant?: 'primary' | 'secondary' | 'conversational';
  title?: string;
  /** Heading level of the title, so the page outline stays correct */
  headingLevel?: 2 | 3 | 4;
  /** Buttons on the right of the header. Use small tertiary buttons. */
  actions?: ReactNode;
  /** Adds the arrow that opens and closes the card */
  collapsible?: boolean;
  defaultExpanded?: boolean;
  /** Controlled open state */
  expanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  /** Removes the inner padding, e.g. for a table that touches the edges */
  flush?: boolean;
  /** Text or buttons under the content */
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
};
/** Groups related content under one title. Without children it shows "No data". */
export function Card({ variant = 'primary', title, headingLevel = 3, actions, collapsible = false, defaultExpanded = true, expanded, onExpandedChange, flush = false, footer, children, className }: CardProps) {
  const uid = useId();
  const [inner, setInner] = useState(defaultExpanded);
  const open = !collapsible || (expanded ?? inner);
  const H = `h${headingLevel}` as 'h3';
  const toggle = () => { setInner(!open); onExpandedChange?.(!open); };
  return (
    <section className={cx('ds-card', `ds-card--${variant}`, !open && 'is-collapsed', className)} aria-labelledby={title ? `${uid}-t` : undefined}>
      {(title || actions || collapsible) && (
        <div className="ds-card__head">
          <H className="ds-card__title" id={`${uid}-t`} title={title}>{title}</H>
          {actions && <div className="ds-card__actions">{actions}</div>}
          {collapsible && (
            <button type="button" className="ds-card__toggle" aria-expanded={open} aria-controls={`${uid}-b`} aria-label={`${open ? 'Collapse' : 'Expand'} ${title ?? 'card'}`} onClick={toggle}>
              <Icon name={open ? 'ui-16pt/arrow-up' : 'ui-16pt/arrow-down'} />
            </button>
          )}
        </div>
      )}
      <div className={cx('ds-card__body', flush && 'ds-card__body--flush')} id={`${uid}-b`} hidden={!open}>{children ?? <EmptyState />}</div>
      {footer && open && <div className="ds-card__foot">{footer}</div>}
    </section>
  );
}

export type Metric = {
  value: ReactNode;
  description?: string;
  /** Colour of the value. Positive is good news, negative is bad news. */
  tone?: 'neutral' | 'positive' | 'negative';
};
export type MetricCardProps = {
  title: string;
  /** 1 to 4 numbers */
  metrics: Metric[];
  /** Large: 16px numbers. Compact: 12px numbers and less padding. */
  size?: 'large' | 'compact';
  /** Splits the numbers into 2 columns. With 4 numbers you get the 2x2 layout from Figma. */
  columns?: 2;
  /** Coloured dot in the corner. Always give it a text meaning. */
  indicator?: { tone: 'positive' | 'negative' | 'warning'; label: string };
  className?: string;
};
/** Key numbers at a glance: 1 to 4 values under one title. */
export function MetricCard({ title, metrics, size = 'large', columns, indicator, className }: MetricCardProps) {
  return (
    <div className={cx('ds-metric', size === 'compact' && 'ds-metric--compact', className)}>
      <div className="ds-metric__head">
        <p className="ds-metric__title">{title}</p>
        {indicator && <span className={cx('ds-metric__dot', `ds-metric__dot--${indicator.tone}`)} role="img" aria-label={indicator.label} title={indicator.label} />}
      </div>
      <ul className="ds-metric__list" style={{ gridTemplateColumns: `repeat(${columns ?? metrics.length}, minmax(0, 1fr))` }}>
        {metrics.map((m, i) => (
          <li key={i}>
            <span className={cx('ds-metric__value', m.tone && m.tone !== 'neutral' && `ds-metric__value--${m.tone}`)}>{m.value}</span>
            {m.description && <span className="ds-metric__desc" title={m.description}>{m.description}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export type SectionCardProps = {
  title: string;
  /** One sentence. It is cut after 3 lines. */
  description?: string;
  /** Icon name from the Icons page (32pt works best) */
  icon?: string;
  /** Where the card leads. Without it the card is a button. */
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  /** Shows the info button in the corner */
  onInfoClick?: () => void;
  className?: string;
};
/** Entry point to a section of the app. The whole card is clickable. */
export function SectionCard({ title, description, icon = 'ui-32pt/placeholder', href, onClick, disabled = false, onInfoClick, className }: SectionCardProps) {
  return (
    <div role="group" aria-label={title} aria-disabled={disabled || undefined} className={cx('ds-section-card', disabled && 'is-disabled', className)}>
      <Icon name={icon} className="ds-section-card__icon" />
      <div className="ds-section-card__text">
        {href && !disabled
          ? <a className="ds-section-card__link" href={href} onClick={onClick}>{title}</a>
          : <button type="button" className="ds-section-card__link" disabled={disabled} onClick={onClick}>{title}</button>}
        {description && <p className="ds-section-card__desc">{description}</p>}
      </div>
      {onInfoClick && (
        <button type="button" className="ds-section-card__info" aria-label={`About ${title}`} disabled={disabled} onClick={onInfoClick}><Icon name="ui-component/field-info" /></button>
      )}
    </div>
  );
}
