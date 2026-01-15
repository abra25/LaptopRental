import { Injectable } from '@angular/core';
import { Rental } from '../entities/Rental';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RentalService {
  rental!:Rental[]

  private baseURL = 'http://localhost:8282/api/v1/rental';

  constructor(private http: HttpClient) {}

  getAllRentals(): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseURL}`);
  }

  getRentalsByUser(userId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseURL}/user/${userId}`);
  }

  getRentalsByLaptop(laptopId: number): Observable<Rental[]> {
    return this.http.get<Rental[]>(`${this.baseURL}/laptop/${laptopId}`);
  }

  createRental(rental: Rental): Observable<Rental> {
    return this.http.post<Rental>(`${this.baseURL}`, rental);
  }

  
  updateRental(rentalId: number, rental: Rental): Observable<Rental> {
    return this.http.put<Rental>(`${this.baseURL}/${rentalId}`, rental);
  }

  
  deleteRental(rentalId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseURL}/${rentalId}`);
  }
}

