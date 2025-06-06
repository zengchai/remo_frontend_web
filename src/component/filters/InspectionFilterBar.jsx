import { FilterDropdown, FilterDateRange, FilterTimeRange } from "./parts";

const InspectionFilterBar = ({ locations = [], filters, setFilters }) => {
  const handleChange = (field) => (value) => {
    setFilters({ ...filters, [field]: value });
  };
  const timeSlots = [
    "09:00 AM - 10:00 AM",
    "10:00 AM - 11:00 AM",
    "11:00 AM - 12:00 PM",
    "12:00 PM - 01:00 PM",
    "01:00 PM - 02:00 PM",
    "02:00 PM - 03:00 PM",
    "03:00 PM - 04:00 PM",
    "04:00 PM - 05:00 PM",
    "05:00 PM - 06:00 PM",
  ];
  return (
    <div className="flex flex-wrap gap-4">
      {/* — Status dropdown (unchanged) — */}
      <FilterDropdown
        label="Status"
        options={[
          { text: "Pending", value: "PENDING" },
          { text: "Approved", value: "APPROVED" },
          { text: "Not Approved", value: "NOT APPROVED" },
          { text: "Completed", value: "COMPLETED" },
        ]}
        value={filters.status}
        onChange={handleChange("status")}
      />

      {/* — Shop dropdown (unchanged) — */}
      <FilterDropdown
        label="Shop"
        options={locations.map((shop) => ({
          text: shop.label,
          value: shop.value,
        }))}
        value={filters.shopId}
        onChange={handleChange("shopId")}
      />

      <div className="w-full flex gap-10">
        {/* — Date Range Picker — */}
        <FilterDateRange
          label="Date Range"
          value={[filters.minDate, filters.maxDate]}
          onChange={(dates, datesString) => {
            setFilters({
              ...filters,
              minDate: datesString[0] || null,
              maxDate: datesString[1] || null,
            });
          }}
        />

        {/* — Time Range Picker (unchanged) — */}
        {/* Time Range (now matches the new FilterTimeRange API) */}
        <FilterDropdown
          label="Time"
          options={timeSlots.map((slot) => ({ text: slot, value: slot }))}
          value={filters.time}
          onChange={handleChange("time")}
        />
      </div>
    </div>
  );
};

export default InspectionFilterBar;
