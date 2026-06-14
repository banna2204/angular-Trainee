import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor
} from '@angular/common/http';
import { finalize, Observable } from 'rxjs';
import { SubjectServiceService } from '../subject/subject-service.service';

@Injectable()
export class LoaderInterceptor implements HttpInterceptor {

  constructor(private subjectService: SubjectServiceService) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    this.subjectService.isLoadingSource.next(true);
    return next.handle(request).pipe(
      finalize(() => {
         setTimeout(() => {
          this.subjectService.isLoadingSource.next(false);
        }, 3000);
      })
    );
  }
}
