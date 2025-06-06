// import { FilterDropdown } from "./parts";
// import { useState, useEffect } from "react";
// import { brands, models } from "../../data/listingData";

// const ForumFilterBar = () => {
//   const [filters, setFilters] = useState({
//     brand: null,
//     model: null,
//   });

//   const [availableModels, setAvailableModels] = useState([]);

//   // Update model list when brand changes
//   useEffect(() => {
//     if (filters.brand) {
//       setAvailableModels(models[filters.brand] || []);
//     } else {
//       setAvailableModels([]);
//     }
//     setFilters((prev) => ({ ...prev, model: null })); // Reset model
//   }, [filters.brand]);

//   const handleChange = (field) => (value) => {
//     setFilters((prev) => ({ ...prev, [field]: value }));
//   };

//   return (
//     <div className="flex flex-wrap gap-4">
//       <FilterDropdown
//         label="Brand"
//         options={brands}
//         onChange={handleChange("brand")}
//         value={filters.brand}
//       />
//       <FilterDropdown
//         label="Model"
//         options={availableModels}
//         onChange={handleChange("model")}
//         value={filters.model}
//       />
//     </div>
//   );
// };
// export default ForumFilterBar;
