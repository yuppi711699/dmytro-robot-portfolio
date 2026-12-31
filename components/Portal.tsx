// The large glass frame every page sits in (the "portal" look).
// The fixed header in the root layout lines up with its inner edge.
// overflow-x-clip: floating glass shapes may poke past the frame but never past the screen edge
// (otherwise phones widen the page and let it scroll sideways; body's own clip doesn't stop that).
export default function Portal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className="relative overflow-x-clip px-2 sm:px-4 md:px-6 pt-2 sm:pt-4 pb-4 md:pb-6">
      <div className={`portal max-w-7xl mx-auto ${className}`}>{children}</div>
    </div>
  );
}
