import { Component, OnInit } from '@angular/core';
import { Select } from '../select/select';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { count } from 'rxjs';

@Component({
  selector: 'app-wrapper',
  imports: [Select, ReactiveFormsModule],
  templateUrl: './wrapper.html',
  styleUrl: './wrapper.scss'
})
export class Wrapper implements OnInit {
countries = [
  { label: 'United States', value: 'US' },
  { label: 'Canada', value: 'CA' },
  { label: 'Mexico', value: 'MX' }
];

formGroup = new FormGroup({
  country: new FormControl(null, { nonNullable: true })
})

ngOnInit() {
  this.formGroup.get('country')?.valueChanges.subscribe(value => {
    console.log('Selected country:', value);
  });
}
}
