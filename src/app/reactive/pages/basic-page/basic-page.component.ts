import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { FormUtils } from '../../../utils/form-utils';
import { FormStatusComponent } from "./form-status/form-status.component";

@Component({
    selector: 'basic-page',
    imports: [ReactiveFormsModule, FormStatusComponent],
    templateUrl: './basic-page.component.html',
})
export class BasicPageComponent {

    private fb = inject(FormBuilder)
    formUtils = FormUtils

    myForm: FormGroup = this.fb.group({
        name: ['', [
            Validators.required,
            Validators.minLength(3)
        ]],
        price: [0, [
            Validators.required,
            Validators.min(10)
        ]],
        inStorage: [0, [
            Validators.required,
            Validators.min(0)
        ]],
    })
}
