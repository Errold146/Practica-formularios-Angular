
import { JsonPipe } from '@angular/common';
import { FormGroup } from '@angular/forms';
import { Component, Input } from '@angular/core';

@Component({
    selector: 'form-status',
    imports: [JsonPipe],
    templateUrl: './form-status.component.html',
})
export class FormStatusComponent {
    @Input() myForm!: FormGroup;
}

