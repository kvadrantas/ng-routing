import { Component, input } from '@angular/core';

@Component({
  selector: 'app-page',
  imports: [],
  templateUrl: './page.html',
  styleUrl: './page.css',
})
export class Page {
  // withComponentInputBinding is required in app.config.ts to handle routes with parameters and bind these parameters to singanls
  pageId = input.required<string>();   // pageId is a route parameter as a signal
  limit = input.required<string>();    // limit is second url parameter as a signal
  page = input.required<{ pageId: string; name: string }>();
}
