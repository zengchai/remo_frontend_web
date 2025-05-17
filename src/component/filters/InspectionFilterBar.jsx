import { FilterDropdown, FilterDateRange, FilterTimeRange } from "./parts";
import { useState } from "react";

const InspectionFilterBar = ({ locations = [], onFilterChange }) => {
  const [filters, setFilters] = useState({
    status: null,
    shopId: null,
    minDate: null,
    maxDate: null,
    minTime: null,
    maxTime: null,
  });

  const handleChange = (field) => (value) => {
    const newFilters = { ...filters, [field]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  return (
    <div className="flex flex-wrap gap-4">
      <FilterDropdown
        label="Status"
        options={[
          { text: "Pending", value: "PENDING" },
          { text: "Approved", value: "APPROVED" },
          { text: "Completed", value: "COMPLETED" },
        ]}
        value={filters.status}
        onChange={handleChange("status")}
      />

      <FilterDropdown
        label="Shop"
        options={locations}
        value={filters.shopId}
        onChange={handleChange("shopId")}
      />

      <div className="w-full flex gap-10">
        <FilterDateRange
          label="Date Range"
          value={{ min: filters.minDate, max: filters.maxDate }}
          onChange={({ min, max }) =>
            handleChange("minDate")(min) & handleChange("maxDate")(max)
          }
        />
        <FilterTimeRange
          label="Time Range"
          value={{ min: filters.minTime, max: filters.maxTime }}
          onChange={({ min, max }) =>
            handleChange("minTime")(min) & handleChange("maxTime")(max)
          }
        />
      </div>
    </div>
  );
};

export default InspectionFilterBar;
