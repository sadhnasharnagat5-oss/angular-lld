import { Component, inject, OnInit } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-multistep-form',
  templateUrl: './multistep-form.component.html',
  styleUrls: ['./multistep-form.component.scss'],
})
export class MultistepFormComponent implements OnInit {
  form!: FormGroup;
  currentStep = 1;
  totalSteps = 3;
  dynamicField: { key: string; label: string }[] = [];
  constructor() {}
  private fb = inject(FormBuilder);

  ngOnInit(): void {
    this.form = this.fb.group({
      personDetail: this.fb.group({
        fName: ['', Validators.required],
        lName: ['', Validators.required],
      }),
      contactDetail: this.fb.group({
        mob: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
      }),
      otherDetail: this.fb.group({
        profession: ['', Validators.required],
        social: ['', Validators.required],
        additionalDetails: this.fb.array([]),
      }),
    });
  }
  get additionalDetails() {
    return this.form.get('otherDetail.additionalDetails') as FormArray;
  }
  additionalClick() {
    this.additionalDetails.push(this.fb.control(''));
  }
  nextClick(currentStep: any) {
    if (currentStep < this.totalSteps) {
      this.currentStep = currentStep + 1;
    }

    console.log(this.form.value);
  }
  backClick(currentStep: any) {
    this.currentStep = currentStep - 1;
  }
  get otherDetailsGroups() {
    return this.form.controls['otherDetail'] as FormGroup;
  }
  addField() {
    let index = this.dynamicField.length + 1;
    let key = `skill${index}`;
    let label = `skill  ${index}`;
    this.otherDetailsGroups.addControl(key, this.fb.control(''));
    this.dynamicField.push({ key, label });
  }
  onSubmit() {
    console.log(this.form.value);
  }
}
