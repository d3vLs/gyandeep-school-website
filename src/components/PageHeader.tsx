interface PageHeaderProps {
  title: string;
  subtitle: string;
  badge?: string;
}

export function PageHeader({ title, subtitle, badge }: PageHeaderProps) {
  return (
    <section className="bg-[var(--primary)] text-white py-12 sm:py-16 border-b border-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {badge && (
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/30 text-amber-200 text-xs font-semibold uppercase tracking-wider mb-3">
            {badge}
          </span>
        )}
        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold mb-3">
          {title}
        </h1>
        <p className="text-emerald-100/90 text-base sm:text-lg max-w-2xl">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
