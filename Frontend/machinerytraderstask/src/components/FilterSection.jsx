const FilterSection = ({
  categories,
  selectedCategory,
  onCategoryChange,
  manufacturers,
  selectedManufacturers,
  onManufacturerChange,
  models,
  selectedModels,
  onModelChange,
  searchKeyword,
  onKeywordChange,
  onSearch,
}) => {
  return (
    <div className="bg-gray-50 shadow p-6 rounded-lg mt-6 ml-16 mr-16 mb-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-end">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2 pr-8"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.id || cat.name} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <select
          value={selectedManufacturers}
          onChange={(e) => onManufacturerChange(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        >
          <option value="">All Manufacturers</option>
          {manufacturers.map((man) => (
            <option key={man.id} value={man.id}>
              {man.name}
            </option>
          ))}
        </select>

        <select
          value={selectedModels}
          onChange={(e) => onModelChange(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md p-2"
        >
          <option value="">All Models</option>
          {models.map((mod) => (
            <option key={mod.id} value={mod.id}>
              {mod.name}
            </option>
          ))}
        </select>

        <div>
          <label className="block text-sm font-medium text-gray-700">
            Keyword
          </label>
          <input
            type="text"
            placeholder="Search..."
            value={searchKeyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            className="mt-1 block w-full border border-gray-300 rounded-md p-2"
          />
        </div>

        <div>
          <button
            onClick={onSearch}
            className="w-full py-2 px-4 rounded-md transition mt-6 bg-red-600 text-white hover:bg-red-700"
          >
            Search
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
