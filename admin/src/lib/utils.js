import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// cn(): safely joins Tailwind class names.
// - clsx: handles conditional/dynamic values (false, undefined, objects...)
// - twMerge: resolves CONFLICTS intelligently (the last class wins,
//   e.g. passing "p-2" overrides a base "p-3" instead of stacking both)
// This replaces error-prone manual string concatenation ("h-fit" + className).
export function cn(...classNames) {
  return twMerge(clsx(classNames));
}