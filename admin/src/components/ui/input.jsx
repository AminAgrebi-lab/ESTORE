import { cn } from '../../lib/utils'; // Safe Tailwind class merging

// Reusable Input component wrapping the native input with the house
// .custom-input class. Attributes like placeholder, name and id flow
// through automatically via the ...props spread.
export function Input({ type, className, ...props }) {
  return (
    <input
      type={type}
      className={cn('custom-input', className)}
      {...props}
    />
  );
}