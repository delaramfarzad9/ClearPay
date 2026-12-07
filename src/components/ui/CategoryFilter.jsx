
export default function CategoryFilter({
  categories,
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <div
      role="group"
      aria-label="Filter features by category"
      className="flex flex-wrap gap-2 sm:gap-3"
    >
      {categories.map((category) => {
        const isActive = selectedCategory === category;

        return (
          <button
            key={category}
            type="button"
            aria-pressed={isActive}
            onClick={() => onCategoryChange(category)}
            className={`min-h-11 rounded-pill border px-5 py-2.5 text-sm font-semibold transition-colors duration-200 sm:px-6 ${
              isActive
                ? "border-transparent bg-primary text-on-primary"
                : "border-line bg-surface text-foreground hover:bg-primary-soft"
            }`}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
