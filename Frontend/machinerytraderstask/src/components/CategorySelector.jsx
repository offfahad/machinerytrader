import { useNavigate } from "react-router-dom";

const CategorySelector = ({ categories }) => {
  const navigate = useNavigate();

  return (
    <div className="my-6 text-center">
      <h2 className="text-2xl font-semibold mb-6">
        New & Used Construction Equipment For Sale
      </h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-8 justify-items-center bg-gray-50 p-6 rounded-lg shadow ml-16 mr-16">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() =>
              navigate("/results", {
                state: { category: category.name },
              })
            }
            className="flex flex-col items-center cursor-pointer hover:scale-105 transition-transform"
          >
            <img
              src={category.img}
              alt={category.name}
              className="h-20 w-20 object-contain mb-2"
            />
            <span className="text-sm font-medium text-center">
              {category.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
