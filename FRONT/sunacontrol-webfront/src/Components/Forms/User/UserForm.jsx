import React from 'react';
import Field from './Field';

const UserForm = ({ formData, setFormData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: name === 'role' ? Number(value) : value
    }));
  }

  return (
    <div className="flex flex-col gap-4">
      <Field label="Nome">
        <input
          name="nome"
          value={formData.nome || ''}
          onChange={handleChange}
          className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        />
      </Field>

      <Field label="Apelido">
        <input
          name="apelido"
          value={formData.apelido || ''}
          onChange={handleChange}
          className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        />
      </Field>

      <Field label="CPF">
        <input
          name="cpf"
          value={formData.cpf || ''}
          onChange={handleChange}
          className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        />
      </Field>

      <Field label="Senha">
        <input
          name="senha"
          placeholder='Deixe em branco continuar com a mesma senha'
          value={formData.senha || ''}
          onChange={handleChange}
          className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        />
      </Field>
      <Field label="Cargo">
        <select
          name="role"
          value={formData.role ?? ''}
          onChange={handleChange}
          className="border rounded-lg p-2 focus:ring-2 focus:ring-blue-500"
        >
          <option value="">Selecione...</option>
          <option value={1}>ADMIN</option>
          <option value={2}>VENDEDOR</option>
          <option value={3}>OPERADOR_CORTE</option>
          <option value={4}>OPERADOR_EXTRUSÃO</option>
          <option value={5}>DEFAULT</option>
        </select>
      </Field>
    </div>
  );
};

export default UserForm;
