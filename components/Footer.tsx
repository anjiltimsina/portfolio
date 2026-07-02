export default function Footer() {
  return (
    <footer className="px-6 sm:px-8 py-8 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[12px] text-ink-faint">
        <p>© {new Date().getFullYear()} Anjil Timsina. Built from scratch, shipped on Vercel.</p>
        <p>Kathmandu, Nepal</p>
      </div>
    </footer>
  );
}
