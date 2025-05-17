import { useState } from "react";
import { Slider, InputNumber } from "antd";

const FilterRangeSlider = ({ label, min, max, step = 1, onChange }) => {
  const [range, setRange] = useState([min, max]);

  const handleSliderChange = (value) => {
    setRange(value);
    onChange(value); // Propagate to parent
  };

  const handleInputChange = (index, value) => {
    const newRange = [...range];
    newRange[index] = value;
    setRange(newRange);
    onChange(newRange);
  };

  return (
    <div className="form-control w-full">
      <label className="label">
        <span className="label-text mr-4">{label}</span>
        <div className="flex gap-2 items-center">
          <InputNumber
            min={min}
            max={range[1]}
            step={step}
            value={range[0]}
            onChange={(value) => handleInputChange(0, value)}
            size="small"
          />
          <span>-</span>
          <InputNumber
            min={range[0]}
            max={max}
            step={step}
            value={range[1]}
            onChange={(value) => handleInputChange(1, value)}
            size="small"
          />
        </div>
      </label>
      <Slider
        range
        min={min}
        max={max}
        step={step}
        value={range}
        onChange={handleSliderChange}
      />
    </div>
  );
};

export default FilterRangeSlider;
