// The large glass frame every page sits in (the "portal" look).
// The fixed header in the root layout lines up with its inner edge.
export default function Portal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="relative px-2 sm:px-4 md:px-6 pt-2 sm:pt-4 pb-4 md:pb-6">
      <div className={`portal max-w-7xl mx-auto ${className}`}>{children}</div>
    </div>
  );
}
