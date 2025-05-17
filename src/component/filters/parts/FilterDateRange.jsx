import { DatePicker } from "antd";
const { RangePicker } = DatePicker;

const FilterDateRange = ({ label, onChange }) => {
  return (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text">{label}</span>
      </label>
      <RangePicker className="w-full" onChange={onChange} />
    </div>
  );
};

export default FilterDateRange;
