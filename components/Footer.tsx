export default function Footer() {
  return (
    <footer className="bg-window-dark text-paper">
      <div className="wrap">
        <div className="flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-white/25 py-6 text-base">
          <p>© {new Date().getFullYear()} Anjil Timsina</p>
          <p>Kathmandu, Nepal</p>
        </div>
      </div>
    </footer>
  );
}
