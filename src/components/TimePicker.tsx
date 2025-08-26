import React, { useState } from 'react';
import ReactTimePicker from 'react-time-picker';

const TimePicker: React.FC = () => {
  const [value, setValue] = useState('10:00');

  return (
    <div className="p-4">
      <ReactTimePicker
        onChange={setValue}
        value={value}
        className="border rounded p-2"
      />
    </div>
  );
};

export default TimePicker;
