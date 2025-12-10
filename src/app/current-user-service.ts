import { Injectable } from '@angular/core';
import { of } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CurrentUserService {
  private currentUser = {
    id: 1,
    name: 'John Doe',
    isLoggedIn: true,
  };

  public currentUser$ = of(this.currentUser);
  
}
