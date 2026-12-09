type IconProps = { className?: string; size?: number | string };

export const OracleMark = ({ className, size = 22 }: IconProps) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden
  >
    <rect x="2" y="6.25" width="20" height="11.5" rx="5.75" stroke="#F80000" strokeWidth="2.4" />
  </svg>
);

export const TableauPlus = ({ className, size = 22 }: IconProps) => (
  <svg
    className={className}
    width={size}
    height={size}
    viewBox="0 0 24 24"
    aria-hidden
  >
    <rect x="9.5" y="1.5" width="5" height="5" rx="0.7" fill="#E97627" />
    <rect x="9.5" y="9.5" width="5" height="5" rx="0.7" fill="#E97627" />
    <rect x="9.5" y="17.5" width="5" height="5" rx="0.7" fill="#E97627" />
    <rect x="1.5" y="9.5" width="5" height="5" rx="0.7" fill="#E97627" />
    <rect x="17.5" y="9.5" width="5" height="5" rx="0.7" fill="#E97627" />
  </svg>
);
