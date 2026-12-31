import { cn } from '../../lib/utils'; // Class-merging utility (clsx + tailwind-merge)

// Reusable Label component for every form field in MyStore.
// Props:
//  - className: extra Tailwind classes merged safely via cn()
//  - required:  flag that conditionally renders the red asterisk
//  - htmlFor:   connects the label to its input (accessibility)
//  - children:  the label text itself
export default function Label({ className, required, htmlFor, children }) {
  return (
    // cn() merges the base classes with any custom className passed in —
    // no manual spaces, no broken class names
    <div className={cn('text-sm lg:text-base h-fit', className)}>
      <label htmlFor={htmlFor}>
        {children}
        {/* Conditional rendering: asterisk ONLY for required fields */}
        {required && <span className="text-red-500"> *</span>}
      </label>
    </div>
  );
}