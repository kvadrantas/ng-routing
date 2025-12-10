import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Products } from './products/products';
import { Settings } from './settings/settings';
import { Page } from './page/page';
import { NotFound } from './not-found/not-found';
import { SettingsProfile } from './settings-profile/settings-profile';
import { LazyLoadingComponent } from './lazy-loading-component/lazy-loading-component';
import { ForLogedInUserOnly } from './for-loged-in-user-only/for-loged-in-user-only';
import { authGuard } from './authGuard';
import { pageResolver } from './data.resolver';

export const routes: Routes = [
    // Home route with empty path
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: Dashboard
    },
    {
        path: 'products',
        component: Products
    },
    // {
    //     path: 'settings',
    //     component: Settings
    // },
    {
        path: 'pages',
        component: Page
    },
    {
        path: 'pages/:pageId',
        component: Page,
        resolve: {
            page: pageResolver
        }
    },
    // If you want to migrate old path to new path but keep functioning old path as well.
    // So basically you need to redirect old path to new.
    {
        path: 'old-pages/:pageId',
        redirectTo: (route: any) => {
            return `/pages/${route.params['pageId']}?limit=${route.params['limit']}`;
        }
    },
    // NESTED OR CHILD ROUTES EXAMPLE
    // Dont forget to add <router-outlet></router-outlet> in Settings component template to render child routes
    {
        path: 'settings',
        component: Settings,
        children: [
            {
                path: 'profile',
                component: SettingsProfile
            }
        ]
    },
    // Add routes with lazy loading
    // This allow to load destination component only when route link is clicked. Lazy loading if you want to make you boundle smaller and aplication loading faster
    {
        path: 'lazy-loading',
        loadComponent: () =>
            import('./lazy-loading-component/lazy-loading-component').then((c) => c.LazyLoadingComponent)
    },
    {
        path: 'for-loged-in-user-only',
        component: ForLogedInUserOnly,
        canActivate: [authGuard]
    },
    // NOT FOUND. Handle non existing routes with 2 star path
    {
        path: '**',
        component: NotFound
    },
];
