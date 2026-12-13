import { Component, inject, OnInit } from '@angular/core';
import { REGISTRATION_FORM_SCHEMA } from '../../models/dynamic-form-data';
import { DynamicForm, SubmitButton } from '../../models/dynamicform';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-dynamic-form',
  templateUrl: './dynamic-form.component.html',
  styleUrls: ['./dynamic-form.component.scss'],
})
export class DynamicFormComponent implements OnInit {
  schema: DynamicForm[] = REGISTRATION_FORM_SCHEMA;
  registrationForm!: FormGroup;

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {
    this.registrationForm = this.buildFormDynamic(this.schema);
  }

  buildFormDynamic(schema: DynamicForm[]) {
    let group: any = {};
    let sorteSchema = [...schema].sort((a, b) => a.order - b.order);
    sorteSchema.forEach((field) => {
      if (field.type == 'button' || field.type == 'submit') return;
      if (field.type == 'group' && field.children) {
        group[field.key] = this.buildFormDynamic(field.children);
      } else {
        const validators = field.required
          ? [
              field.type === 'checkbox'
                ? Validators.requiredTrue
                : Validators.required,
            ]
          : [];
        const initialValue =
          field.type === 'checkbox'
            ? Boolean(field.value)
            : (field.value ?? '');
        group[field.key] = this.fb.control(initialValue, validators);
      }
    });
    console.log(group);

    return this.fb.group(group);
  }
  asFormGroup(control: AbstractControl) {
    return control as FormGroup;
  }

  onDynamicButtonClick(value: any) {
    console.log(this.registrationForm);
    if (value == SubmitButton.SUBMIT) {
      if (this.registrationForm.valid) {
        console.log('form submit', this.registrationForm);
      }
    } else {
      console.log('form reset');
    }
  }
  onSubmit() {
    console.log('submit');
  }
}
