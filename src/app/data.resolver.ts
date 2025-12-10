// Resolver Can resolve some data or make an api call before you visit route.
// This can be used to query some data from backend before visiting the link.
// Here is resolver function pageResolver, which would use observable to return some data from api, but here we are mocking returned object with {pageId, name: ‚Foo‘}

import { ResolveFn } from "@angular/router";
import { of } from "rxjs";

export const pageResolver: ResolveFn<Object> = (route, state) => {
    const pageId = route.paramMap.get('pageId');
    return of({
        pageId,
        name: 'This data is from resolver',
    })
}