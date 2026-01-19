import React from 'react';

const Field = ({ label, children }) => (
  <div className="flex flex-col gap-1">
    <label className="text-sm text-gray-600 font-medium">
      {label}
    </label>
    {children}
  </div>
);

export default Field;