import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'home',
    },
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: '**',
        redirectTo: 'home'
    }
];
