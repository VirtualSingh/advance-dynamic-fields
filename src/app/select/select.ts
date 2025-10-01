import { Component, Input, forwardRef, OnInit, OnDestroy } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MAT_FORM_FIELD_DEFAULT_OPTIONS, MatFormField, MatLabel, MatSuffix } from '@angular/material/form-field';
import { MatOption, MatSelect, MatSelectTrigger } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Subject, takeUntil } from 'rxjs';
import { CommonModule } from '@angular/common';

export interface SelectOption {
  [key: string]: any;
}

@Component({
  selector: 'app-select',
  imports: [
    CommonModule,
    MatFormField, 
    MatSelect, 
    MatSelectTrigger,
    MatLabel, 
    MatOption, 
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    MatSuffix,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './select.html',
  styleUrl: './select.scss',
  providers: [
    { 
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS, 
      useValue: { appearance: 'outline', floatLabel: 'always' } 
    },
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => Select),
      multi: true
    }
  ],
})
export class Select implements ControlValueAccessor, OnInit, OnDestroy {
  private destroy$ = new Subject<void>();
  
  @Input({ required: true }) fieldName = 'Select';
  @Input() placeholder = 'Select an option';
  @Input({ required: true }) options: SelectOption[] = [];
  @Input() optionLabel = 'label';
  @Input() optionValue = 'value';
  @Input() showClear = false;
  @Input() filter = false;
  @Input() filterBy = 'label';
  @Input() disabled = false;

  selectedValue: any = null;
  filteredOptions: SelectOption[] = [];
  searchControl = new FormControl('');
  
  // ControlValueAccessor methods
  private onChange = (value: any) => {};
  private onTouched = () => {};

  ngOnInit() {
    this.filteredOptions = [...this.options];
    
    // Subscribe to search input changes
    this.searchControl.valueChanges
      .pipe(takeUntil(this.destroy$))
      .subscribe(searchValue => {
        this.filterOptions(searchValue || '');
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  writeValue(value: any): void {
    this.selectedValue = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  onSelectionChange(value: any): void {
    this.selectedValue = value;
    this.onChange(value);
    this.onTouched();
  }

  clearSelection(): void {
    this.selectedValue = null;
    this.onChange(null);
    this.onTouched();
  }

  clearSearch(): void {
    this.searchControl.setValue('');
    this.filteredOptions = [...this.options];
  }

  filterOptions(searchValue: string): void {
    if (!searchValue.trim()) {
      this.filteredOptions = [...this.options];
      return;
    }

    this.filteredOptions = this.options.filter(option => {
      const filterValue = option[this.filterBy];
      return filterValue?.toString().toLowerCase().includes(searchValue.toLowerCase());
    });
  }

  getDisplayValue(): string {
    if (!this.selectedValue) return '';
    
    const selectedOption = this.options.find(option => 
      option[this.optionValue] === this.selectedValue
    );
    
    return selectedOption ? selectedOption[this.optionLabel] : '';
  }
}
