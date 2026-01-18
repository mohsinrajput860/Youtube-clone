
const CategoryBar = ({ categories, activeCategory, onSelect }) => {
  return (
    <div className="no-scrollbar flex gap-2 overflow-x-auto rounded-2xl border border-slate-200/70 bg-white/80 px-3 py-2 shadow-sm transition dark:border-white/10 dark:bg-white/5">
      {categories.map((category) => {
        const isActive = category === activeCategory
        return (
          <button
            key={category}
            type="button"
            onClick={() => onSelect(category)}
            className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/70 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-slate-900 ${isActive
                ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/15 dark:bg-white dark:text-slate-900 dark:shadow-white/10'
                : 'bg-transparent text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-white/10'
              }`}
          >
            {category}
          </button>
        )
      })}
    </div>
  )
}

export default CategoryBar
