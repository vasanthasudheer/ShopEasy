import { Routes } from '@angular/router';
import { Login } from '../pages/login/login';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'pages/login',
        pathMatch: 'full',
    },
    {
        path: 'pages/login',component:Login
    }
];
