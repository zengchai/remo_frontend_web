import { DatePicker } from "antd";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const FilterDateRange = ({ label, onChange }) => {
  return (
    <div className="form-control w-full">
      <label>{label}</label>
      <RangePicker className="ml-5"
        presets={[
          { label: "Last 7 Days", value: [dayjs().add(-7, "d"), dayjs()] },
          { label: "Last 14 Days", value: [dayjs().add(-14, "d"), dayjs()] },
          { label: "Last 30 Days", value: [dayjs().add(-30, "d"), dayjs()] },
          { label: "Last 90 Days", value: [dayjs().add(-90, "d"), dayjs()] },
        ]}
        onChange={onChange}
      />
    </div>
  );
};

export default FilterDateRange;
