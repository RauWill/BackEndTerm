export default function Spinner({ size = 'md', color = 'blue', className = '' }) {
  const sizes = { sm: 'h-4 w-4', md: 'h-8 w-8', lg: 'h-12 w-12', xl: 'h-16 w-16' };
  const colors = { blue: 'border-blue-500', green: 'border-green-500', white: 'border-white', yellow: 'border-yellow-400' };
  return (
    <div
      className={`${sizes[size]} border-4 ${colors[color]} border-t-transparent rounded-full animate-spin ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
