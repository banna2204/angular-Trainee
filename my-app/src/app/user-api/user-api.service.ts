import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs/internal/Observable';
import {User} from './user';
import { throwError } from 'rxjs/internal/observable/throwError';
import { catchError } from 'rxjs/internal/operators/catchError';

@Injectable({
  providedIn: 'root'
})
export class UserApiService {

  constructor(private httpClient: HttpClient) { }

  getUsers(): Observable<User[]> {
  return this.httpClient.get<User[]>('https://jsonplaceholder.typicode.com/users')
  .pipe(
    catchError((error) => {

      console.error('Service Error:', error);
      
      return throwError(
        () => new Error('Unable to fetch users')
      );
    })
  );
}

createUser(user: User): Observable<User> {
  return this.httpClient.post<User>('https://jsonplaceholder.typicode.com/users', user)
  .pipe(
    catchError((error) => {
      console.error('Service Error:', error);
      return throwError(
        () => new Error('Unable to create user')
      );
    })
  );  
}
}
