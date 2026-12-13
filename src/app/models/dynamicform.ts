export interface DynamicForm {
  key: string;
  label: string;
  type:
    | 'text'
    | 'number'
    | 'email'
    | 'checkbox'
    | 'group'
    | 'button'
    | 'submit';
  order: number;
  required?: boolean;
  value?: any;
  placeholder?: string;
  actionName?: string;
  children?: DynamicForm[];
}
export const SubmitButton = {
  SUBMIT: 'submitform',
  RESET: 'reset',
};
