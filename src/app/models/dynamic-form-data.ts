import { DynamicForm } from '../models/dynamicform';

export const REGISTRATION_FORM_SCHEMA: DynamicForm[] = [
  {
    key: 'fullName',
    label: 'Full Name',
    type: 'text',
    order: 1,
    required: true,
    placeholder: 'Sadhna Sharnagat',
  },
  {
    key: 'email',
    label: 'Email',
    type: 'email',
    order: 2,
    required: true,
    placeholder: 'name@example.com',
  },
  { key: 'age', label: 'Age', type: 'number', order: 3, placeholder: '25' },

  {
    key: 'address',
    label: 'Address Details',
    type: 'group',
    order: 4,
    children: [
      {
        key: 'street',
        label: 'Street',
        type: 'text',
        order: 1,
        required: true,
        placeholder: '12 MG Road',
      },
      {
        key: 'city',
        label: 'City',
        type: 'text',
        order: 2,
        required: true,
        placeholder: 'Bengaluru',
      },
      {
        key: 'zipCode',
        label: 'Zip Code',
        type: 'number',
        order: 3,
        required: true,
        placeholder: '560001',
      },
    ],
  },

  {
    key: 'company',
    label: 'Company Details',
    type: 'group',
    order: 5,
    children: [
      {
        key: 'companyName',
        label: 'Company Name',
        type: 'text',
        order: 1,
        placeholder: 'Ernst & Young',
      },
      {
        key: 'designation',
        label: 'Designation',
        type: 'text',
        order: 2,
        placeholder: 'Senior Consultant',
      },
    ],
  },

  {
    key: 'terms',
    label: 'I accept the terms and conditions',
    type: 'checkbox',
    order: 6,
    required: true,
  },

  {
    key: 'reset',
    label: 'Reset',
    type: 'button',
    order: 7,
    actionName: 'resetForm',
  },
  { key: 'submitform', label: 'Register', type: 'submit', order: 8 },
];
