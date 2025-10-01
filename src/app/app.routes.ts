import { Routes } from '@angular/router';
import { Wrapper } from './wrapper/wrapper';


export const routes: Routes = [
    { path: '', redirectTo: 'select', pathMatch: 'full' },
    { path: 'select', component: Wrapper },
    { path: 'input', component: Wrapper },
    { path: 'date-range', component: Wrapper },
    { path: 'table', component: Wrapper },
];
