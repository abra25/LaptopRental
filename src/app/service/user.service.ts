import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../entities/User';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseUrl = 'http://localhost:8282/api/v1/user';
  user: User[] = [];

  constructor(private http: HttpClient) {}

  public login(username: string, password: string): Observable<User> {
  const loginData = { username, password };
  return this.http.post<User>(`${this.baseUrl}/login`, loginData);
}


  public register(user: User): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}`, user);
  }

  public getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.baseUrl);
  }

  public getUserById(userId: number): Observable<User> {
    return this.http.get<User>(`${this.baseUrl}/${userId}`);
  }

  public updateUser(userId: number, user: User): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}/${userId}`, user);
  }

  public deleteUser(userId: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${userId}`);
  }
}
