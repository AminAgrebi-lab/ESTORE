import { cn } from '../../lib/utils'; // Safe Tailwind class merging (clsx + tailwind-merge)

// Reusable Button component for the whole MyStore admin.
// Props:
//  - className: extra Tailwind classes merged OVER the base class (last wins)
//  - onClick:   click handler forwarded to the native button
//  - children:  the button content/label
//  - ...props:  every other native attribute (type, disabled, name...) passes through
export function Button({ className, onClick, children, ...props }) {
  return (
    <button
      className={cn('custom-submit-btn', className)}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
}