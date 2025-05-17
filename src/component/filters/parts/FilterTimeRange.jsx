import { TimePicker } from "antd";

const { RangePicker: TimeRangePicker } = TimePicker;

const FilterTimeRange = ({ label, onChange }) => {
  return (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text">{label}</span>
      </label>
      <TimeRangePicker className="w-full" onChange={onChange} format="HH:mm" />
    </div>
  );
};

export default FilterTimeRange;
