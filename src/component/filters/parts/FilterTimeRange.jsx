// src/parts/FilterTimeRange.jsx

import React from "react";
import { TimePicker } from "antd";
import dayjs from "dayjs";

const { RangePicker } = TimePicker;

/**
 * Props:
 *   - label: string
 *   - value: { min: string|null, max: string|null }
 *       • each string should be in "HH:mm" format, e.g. "09:30"
 *       • or null if no time is selected
 *   - onChange: ({ min: string|null, max: string|null }) => void
 */
const FilterTimeRange = ({ label, value, onChange }) => {
  // Convert the incoming strings ("09:30") into Dayjs objects,
  // or null if they’re not defined.
  const start = value.min ? dayjs(value.min, "HH:mm") : null;
  const end = value.max ? dayjs(value.max, "HH:mm") : null;

  return (
    <div className="form-control w-full">
      <label>{label}</label>

      <RangePicker
        className="w-full"
        value={[start, end]}
        format="HH:mm"
        allowClear
        onChange={(moments, timeStrings) => {
          // `moments` is either [Dayjs, Dayjs] or null.
          // `timeStrings` is either [string, string] or null.
          if (!moments || !timeStrings) {
            onChange({ min: null, max: null });
          } else {
            onChange({
              min: timeStrings[0] || null,
              max: timeStrings[1] || null,
            });
          }
        }}
      />
    </div>
  );
};

export default FilterTimeRange;
