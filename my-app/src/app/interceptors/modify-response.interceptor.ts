import { HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map } from 'rxjs/operators';

@Injectable()
export class ResponseInterceptor
implements HttpInterceptor {

  intercept(
    req: HttpRequest<any>,
    next: HttpHandler
  ) {

    return next.handle(req).pipe(

      map((event: any) => {

        if (event.body) {

          event.body = {
            ...event.body,
            intercepted: true
          };

        }

        return event;

      })

    );
  }
}