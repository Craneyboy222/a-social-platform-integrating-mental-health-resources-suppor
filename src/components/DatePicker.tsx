import React from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

type DatePickerComponentProps = {
  selected: Date | null;
  onChange: (date: Date | null) => void;
};

const DatePickerComponent: React.FC<DatePickerComponentProps> = ({ selected, onChange }) => {
  return (
    <DatePicker
      selected={selected}
      onChange={onChange}
      className="border rounded p-2"
      dateFormat="yyyy/MM/dd"
    />
  );
};

export default DatePickerComponent;
