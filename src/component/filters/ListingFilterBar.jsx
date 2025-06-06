import { useState, useEffect } from "react";
import { FilterDropdown, FilterRangeSlider } from "./parts";
import { listingFilters } from "../../data/listingData";
import { fetchAllMotorcycleModels } from "../../features/listing/listingService";

const ListingFilterBar = ({ filters, onFilterChange }) => {
  const [brands, setBrands] = useState([]);
  const [models, setModels] = useState({});
  const [availableModels, setAvailableModels] = useState([]);

  useEffect(() => {
    fetchAllMotorcycleModels().then((res) => {
      const data = res.data.motorcycleModels;
      const brandSet = new Set();
      const brandModels = {};
      Object.values(data).forEach((obj) => {
        const [brand, model] = Object.entries(obj)[0];
        brandSet.add(brand);
        if (!brandModels[brand]) brandModels[brand] = [];
        brandModels[brand].push({ text: model, value: model });
      });
      setBrands([...brandSet].map((brand) => ({ text: brand, value: brand })));
      setModels(brandModels);
    });
  }, []);

  useEffect(() => {
    if (filters.brand && models[filters.brand]) {
      setAvailableModels(models[filters.brand]);
    } else {
      setAvailableModels([]);
    }
  }, [filters.brand, models]);

  const handleChange = (field) => (value) => {
    onFilterChange({ ...filters, [field]: value });
  };

  const handleYearRangeChange = (range) => {
    onFilterChange({
      ...filters,
      minYear: range[0],
      maxYear: range[1],
    });
  };

  const handlePriceRangeChange = (range) => {
    onFilterChange({
      ...filters,
      minPrice: range[0],
      maxPrice: range[1],
    });
  };

  return (
    <div className="flex flex-wrap gap-4">
      <FilterDropdown
        label="Brand"
        options={brands}
        onChange={handleChange("brand")}
        value={filters.brand}
      />
      <FilterDropdown
        label="Model"
        options={availableModels}
        onChange={handleChange("model")}
        value={filters.model}
        disabled={!filters.brand}
      />
      <FilterDropdown
        label="Status"
        options={listingFilters}
        onChange={handleChange("status")}
        value={filters.status}
      />
      <div className="w-full flex gap-10">
        <FilterRangeSlider
          label="Year Range"
          min={1950}
          max={2025}
          value={[filters.minYear || undefined, filters.maxYear || undefined]}
          onChange={handleYearRangeChange}
        />
        <FilterRangeSlider
          label="Price Range (RM)"
          min={0}
          max={1000000}
          step={1000}
          value={[filters.minPrice || undefined, filters.maxPrice || undefined]}
          onChange={handlePriceRangeChange}
        />
      </div>
    </div>
  );
};

export default ListingFilterBar;
