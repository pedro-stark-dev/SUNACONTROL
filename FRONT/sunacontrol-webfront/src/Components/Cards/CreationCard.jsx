import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";

const CreationCard = ({ title, subtitle, fields = [], onSubmit }) => {
  const [formData, setFormData] = useState({});

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow-md border border-gray-200 w-full max-w-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 text-sm">{subtitle}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{title}</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
          <FaPlus className="text-blue-600 text-xl" />
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-4 pt-4 border-t border-gray-100 flex flex-col gap-3"
      >
        {fields.map((field) => (
          <div key={field.name} className="flex flex-col">
            <label className="text-sm text-gray-600 mb-1">
              {field.label}
            </label>

            {field.type === "select" ? (
              <select
                name={field.name}
                onChange={handleChange}
                required
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Selecione...</option>
                {field.options?.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={field.type}
                name={field.name}
                onChange={handleChange}
                required
                className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            )}
          </div>
        ))}

        <button
          type="submit"
          className="mt-3 bg-blue-600 text-white rounded-lg py-2 font-semibold hover:bg-blue-700 transition"
        >
          Enviar
        </button>
      </form>
    </div>
  );
};

export default CreationCard;
