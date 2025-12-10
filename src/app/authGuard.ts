// Guard is a special function which will check your access before you can get to the route.
// We are injecting CurrentUserService and checking currentUser data and if that data exists, 
// auth guard functions returns true, if not- returns false. Based on that user is allowed or not to visit page.
// We are adding authGuard function in auth.guard.ts


import { inject } from "@angular/core";
import { filter, map } from "rxjs";
import { Router } from "@angular/router";
import { CurrentUserService } from "./current-user-service";

export const authGuard = () => {
    const currentUserService = inject(CurrentUserService);
    const router = inject(Router);

    return currentUserService.currentUser$.pipe(
        filter((currentUser) => currentUser !== undefined),
        map((currentUser) => {
            if (!currentUser.isLoggedIn) {
                router.navigateByUrl('/');
                return false;
            }
            
            return true;
        })
    )
};