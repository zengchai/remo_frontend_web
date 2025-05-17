import React from 'react';
import { Select } from 'antd';

const { Option } = Select;

const FilterDropdown = ({ label, options = [], onChange, value }) => {
  return (
    <div className="form-control w-full flex">
      <label>{label}</label>
      <Select className="w-full ml-5"
        showSearch
        placeholder={`Select ${label}`}
        onChange={onChange}
        value={value}
        allowClear
      >
        {options.map(option => (
          <Option key={option.value} value={option.value}>
            {option.text}
          </Option>
        ))}
      </Select>
    </div>
  );
};

export default FilterDropdown;