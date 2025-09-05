import React, { useState, useEffect } from "react";
import CategorySelector from "../components/CategorySelector";
import FilterSection from "../components/FilterSection";
import Header from "../components/Header";
import {
  fetchCategories,
  fetchManufacturers,
  fetchModels,
} from "../services/api";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [manufacturers, setManufacturers] = useState([]);
  const [selectedManufacturers, setSelectedManufacturers] = useState(null);
  const [models, setModels] = useState([]);
  const [selectedModels, setSelectedModels] = useState(null);
  const [searchKeyword, setSearchKeyword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const loadData = async () => {
      const cats = await fetchCategories();
      setCategories(cats);
      const mans = await fetchManufacturers();
      setManufacturers(mans);
    };
    loadData();
  }, []);

  const handleCategoryChange = async (category) => {
    setSelectedCategory(category);
    setSelectedManufacturers([]);
    setSelectedModels([]);

    const mans = await fetchManufacturers(category);
    setManufacturers(mans);

    setModels([]);
  };

  const handleManufacturerChange = async (man) => {
    setSelectedManufacturers(man);
    setSelectedModels([]);

    if (selectedCategory && man) {
      const mods = await fetchModels(selectedCategory, man);
      console.log("Fetched Models:", mods);
      setModels(mods);
    } else {
      setModels([]);
    }
  };

  const handleSearch = () => {
    navigate("/results", {
      state: {
        ...(selectedCategory &&
          selectedCategory !== "" && { category: selectedCategory }),
        ...(selectedManufacturers && {
          manufacturers: [selectedManufacturers],
        }),
        ...(selectedModels && { models: [selectedModels] }),
        ...(searchKeyword && { keyword: searchKeyword }),
      },
    });
  };

  return (
    <div>
      <Header />
      <div className="pt-8">
        <CategorySelector
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
        />
        <FilterSection
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          manufacturers={manufacturers}
          selectedManufacturers={selectedManufacturers}
          onManufacturerChange={handleManufacturerChange}
          models={models}
          selectedModels={selectedModels}
          onModelChange={setSelectedModels}
          searchKeyword={searchKeyword}
          onKeywordChange={setSearchKeyword}
          onSearch={handleSearch}
        />
      </div>
    </div>
  );
};

export default HomePage;
