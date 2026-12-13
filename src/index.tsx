import {
  useState,
  useEffect,
  useId,
  useRef,
  type ComponentProps,
  type ReactNode,
} from "react";
import "./style.css";

export type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
};
export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  className = "",
  disabled,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      {...props}
      className={["mz-btn", variant, size, className].join(" ")}
      aria-busy={loading}
      disabled={disabled || loading}
    >
      {loading ? "Загрузка…" : children}
    </button>
  );
}

export type InputProps = ComponentProps<"input"> & {
  label: string;
  error?: string;
};
export function Input({ label, error, ...props }: InputProps) {
  const id = useId();
  return (
    <label className="mz-input">
      {label}
      <input
        {...props}
        aria-invalid={!!error}
        aria-describedby={error ? id : undefined}
      />
      {error && (
        <small id={id} role="alert">
          {error}
        </small>
      )}
    </label>
  );
}

export type SwitchProps = {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  children?: ReactNode;
};
export function Switch({
  label,
  checked,
  onChange,
  disabled,
  children,
}: SwitchProps) {
  return (
    <button
      className="mz-switch"
      type="button"
      role="switch"
      aria-label={label}
      title={label}
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
    >
      {children ?? label}
      <span />
    </button>
  );
}

export type CardProps = {
  title: string;
  children: ReactNode;
  media?: ReactNode;
  tone?: "paper" | "blue" | "rose" | "sun";
};
export function Card({ title, children, media, tone = "paper" }: CardProps) {
  return (
    <article className={"mz-card " + tone}>
      {media}
      <h3>{title}</h3>
      {children}
    </article>
  );
}

export type AccordionProps = {
  items: { title: string; content: ReactNode }[];
  multiple?: boolean;
  compact?: boolean;
};
export function Accordion({
  items,
  multiple = false,
  compact = false,
}: AccordionProps) {
  const group = useId();
  return (
    <div className={"mz-faq" + (compact ? " compact" : "")}>
      {items.map(({ title, content }) => (
        <details key={title} name={multiple ? undefined : group}>
          <summary>{title}</summary>
          <div>{content}</div>
        </details>
      ))}
    </div>
  );
}

export type TabsProps = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  variant?: "solid" | "line";
};
export function Tabs({
  options,
  value,
  onChange,
  label,
  variant = "solid",
}: TabsProps) {
  return (
    <div role="radiogroup" aria-label={label} className={"mz-tabs " + variant}>
      {options.map((option, i) => (
        <button
          type="button"
          role="radio"
          key={option}
          aria-checked={option === value}
          tabIndex={option === value ? 0 : -1}
          onClick={() => onChange(option)}
          onKeyDown={(e) => {
            const offset = (
              {
                ArrowLeft: -1,
                ArrowUp: -1,
                ArrowRight: 1,
                ArrowDown: 1,
              } as Record<string, number>
            )[e.key];
            if (!offset) return;
            e.preventDefault();
            const next = (i + offset + options.length) % options.length;
            onChange(options[next]);
            (
              e.currentTarget.parentElement!.children[next] as HTMLElement
            ).focus();
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

export type ModalProps = {
  title: string;
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: "sm" | "md";
};
export function Modal({
  title,
  open,
  onClose,
  children,
  size = "sm",
}: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null),
    id = useId();
  useEffect(() => {
    const dialog = ref.current!;
    if (open) dialog.showModal();
    else dialog.close();
  }, [open]);
  return (
    <dialog
      className={"mz-modal " + size}
      ref={ref}
      aria-labelledby={id}
      onCancel={onClose}
    >
      <Button variant="ghost" size="sm" aria-label="Закрыть" onClick={onClose}>
        ✕
      </Button>
      <h2 id={id}>{title}</h2>
      {children}
    </dialog>
  );
}

export type SliderProps = {
  label: string;
  min?: number;
  max?: number;
  value: number;
  onChange: (n: number) => void;
  unit?: string;
  disabled?: boolean;
};
export function Slider({
  label,
  min = 1,
  max = 60,
  value,
  onChange,
  unit = "",
  disabled,
}: SliderProps) {
  return (
    <label className="mz-slider">
      {label}
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.valueAsNumber)}
      />
      <output>
        {value}
        {unit}
      </output>
    </label>
  );
}

export type ColorPickerProps = {
  colors: string[];
  value: string;
  onChange: (color: string) => void;
  custom?: boolean;
};
export function ColorPicker({
  colors,
  value,
  onChange,
  custom = true,
}: ColorPickerProps) {
  return (
    <div className="mz-palette" role="group" aria-label="Палитра">
      {colors.map((c) => (
        <button
          type="button"
          key={c}
          aria-label={"Цвет " + c}
          aria-pressed={value === c}
          style={{ background: c }}
          onClick={() => onChange(c)}
        />
      ))}
      {custom && (
        <label
          style={{ background: colors.includes(value) ? undefined : value }}
        >
          +
          <input
            type="color"
            aria-label="Свой цвет"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        </label>
      )}
    </div>
  );
}

export type NavigationProps = {
  links: { label: string; href: string }[];
  vertical?: boolean;
};
export function Navigation({ links, vertical = false }: NavigationProps) {
  const [open, setOpen] = useState(false);
  return (
    <nav
      className={"mz-nav" + (vertical ? " vertical" : "")}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <button
        aria-label="Меню"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? "✕" : "☰"}
      </button>
      <div data-open={open}>
        {links.map((l) => (
          <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
            {l.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
