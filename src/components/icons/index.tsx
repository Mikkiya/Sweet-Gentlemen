import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base({ size = 40, ...props }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 40 40",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...props,
  };
}

/** Step 1 — choose a package (menu card) */
export function IconMenuCard(props: IconProps) {
  return (
    <svg {...base(props)}>
      <rect x="9" y="5" width="22" height="30" rx="2" />
      <path d="M14 13h12M14 19h12M14 25h8" />
    </svg>
  );
}

/** Step 2 — the cart arrives */
export function IconCart(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M7 17h26v11H7z" />
      <path d="M5 17l4-8h22l4 8" />
      <circle cx="12" cy="32" r="3" />
      <circle cx="28" cy="32" r="3" />
    </svg>
  );
}

/** Step 3 — served fresh (dessert cup) */
export function IconCup(props: IconProps) {
  return (
    <svg {...base(props)}>
      <path d="M11 13h18l-2 22H13z" />
      <path d="M12 20h16M12.6 27h14.8" />
      <path d="M25 4l-3 12" />
    </svg>
  );
}

/** Handcrafted fresh (mascarpone / whisking) */
export function IconWhisk(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={0.9}>
      <ellipse cx="20" cy="14" rx="6" ry="10" />
      <path d="M20 4v20M16 6.5c1 5 1 10 0 15M24 6.5c-1 5-1 10 0 15M20 24v12" />
    </svg>
  );
}

/** Quality ingredients (espresso bean / leaf) */
export function IconLeaf(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={0.9}>
      <path d="M20 5c9 8 9 22 0 30c-9-8-9-22 0-30z" />
      <path d="M20 10v25M20 17l-4-3M20 23l4-3M20 29l-4-3" />
    </svg>
  );
}

/** Gentlemanly service (bow tie) */
export function IconBowTie(props: IconProps) {
  return (
    <svg {...base(props)} strokeWidth={0.9}>
      <path d="M17 20L5 12v16zM23 20l12-8v16z" />
      <rect x="17" y="16.5" width="6" height="7" rx="1.5" />
    </svg>
  );
}

export function IconInstagram({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      {...props}
    >
      <rect x="2" y="2" width="14" height="14" rx="4" />
      <circle cx="9" cy="9" r="3.2" />
      <circle cx="13.2" cy="4.8" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function IconWhatsApp({ size = 22, ...props }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.004 2.004c-5.514 0-9.996 4.482-9.996 9.996 0 1.763.464 3.489 1.345 5.003L2 22l5.117-1.341a9.96 9.96 0 0 0 4.887 1.317h.004c5.514 0 9.996-4.482 9.996-9.996 0-2.67-1.04-5.179-2.927-7.066a9.933 9.933 0 0 0-7.073-2.91zm0 18.03h-.003a8.317 8.317 0 0 1-4.24-1.161l-.304-.18-3.037.796.811-2.96-.198-.304a8.293 8.293 0 0 1-1.274-4.425c0-4.583 3.73-8.312 8.316-8.312a8.26 8.26 0 0 1 5.877 2.436 8.259 8.259 0 0 1 2.431 5.88c0 4.583-3.73 8.23-8.379 8.23z" />
    </svg>
  );
}

export function IconFacebook({ size = 18, ...props }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth={1}
      {...props}
    >
      <circle cx="9" cy="9" r="7.5" />
      <path
        d="M10.5 6.5h-1a1.2 1.2 0 0 0-1.2 1.2V9H7v1.8h1.3V15h1.9v-4.2h1.4L12 9h-1.8V7.9c0-.3.2-.5.5-.5h1.3V5.6h-1.5z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

export function IconClose(props: IconProps) {
  return (
    <svg {...base({ size: 18, ...props })} strokeWidth={1.4}>
      <path d="M8 8l24 24M32 8L8 32" />
    </svg>
  );
}

export function IconChevronLeft(props: IconProps) {
  return (
    <svg {...base({ size: 22, ...props })} strokeWidth={1.4} viewBox="0 0 22 22">
      <path d="M14 4l-8 7 8 7" />
    </svg>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <svg {...base({ size: 22, ...props })} strokeWidth={1.4} viewBox="0 0 22 22">
      <path d="M8 4l8 7-8 7" />
    </svg>
  );
}

export function IconPlus(props: IconProps) {
  return (
    <svg {...base({ size: 16, ...props })} strokeWidth={1.2} viewBox="0 0 16 16">
      <path d="M8 1v14M1 8h14" />
    </svg>
  );
}

export function IconPlay(props: IconProps) {
  return (
    <svg width={22} height={24} viewBox="0 0 22 24" fill="currentColor" {...props}>
      <path d="M3 2l17 10L3 22z" />
    </svg>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <svg {...base({ size: 24, ...props })} strokeWidth={1.1} viewBox="0 0 24 24">
      <path d="M6 3h3l2 5-2.5 2a13 13 0 0 0 5.5 5.5l2-2.5 5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4 6.2 2 2 0 0 1 6 3z" />
    </svg>
  );
}
