import { Link } from "react-router-dom";

const Categories = () => {
  const categories = [
    "Action",
    "Adventure",
    "Racing",
    "RPG",
    "FPS",
    "Open World",
  ];

  return (
    <main className="mx-auto max-w-360 px-6 py-12">

      <div>
        <h1 className="text-4xl font-black text-white">
          Game Categories
        </h1>

        <p className="mt-3 text-gray-400">
          Explore games by category.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {categories.map((category) => {
          return (
            <Link
              key={category}
              to={`/categories/${encodeURIComponent(category)}`}
              className="group rounded-2xl border border-white/10 bg-[#151518] p-7 transition hover:-translate-y-1 hover:border-red-500/50"
            >
              <h2 className="text-2xl font-bold text-white transition group-hover:text-red-500">
                {category}
              </h2>

              <p className="mt-3 text-sm text-gray-400">
                Browse {category} games
              </p>

              <span className="mt-6 inline-block text-sm font-semibold text-red-500">
                Explore Category →
              </span>
            </Link>
          );
        })}

      </div>
    </main>
  );
};

export default Categories;