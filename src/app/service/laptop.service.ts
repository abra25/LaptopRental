import { Injectable } from '@angular/core';
import { Laptop } from '../entities/Laptop';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Rental } from '../entities/Rental';

@Injectable({
  providedIn: 'root'
})
export class LaptopService {
 private baseUrl = 'http://localhost:8282/api/v1/laptop';

  constructor(private http: HttpClient) {}

  getAllLaptops(): Observable<Laptop[]> {
    return this.http.get<Laptop[]>(`${this.baseUrl}`);
  }

  getLaptopById(laptopId: number): Observable<Laptop> {
    return this.http.get<Laptop>(`${this.baseUrl}/${laptopId}`);
  }

  // Post laptop with image according to your backend multipart form data structure
  postLaptopWithImage(laptop: Partial<Laptop>, imageFile: File): Observable<Laptop> {
    const formData = new FormData();
    formData.append('brand', laptop.brand ?? '');
    formData.append('model', laptop.model ?? '');
    formData.append('specs', laptop.specs ?? '');
    formData.append('lap_condition', laptop.lap_condition ?? 'Good');
    formData.append('availability', String(laptop.availability ?? true));
    formData.append('imageFile', imageFile); // **must match backend param name exactly**

    return this.http.post<Laptop>(this.baseUrl, formData);
  }

  // Update laptop with optional image upload
  updateLaptopWithImage(
    laptopId: number,
    laptop: Partial<Laptop>,
    imageFile?: File
  ): Observable<Laptop> {
    const formData = new FormData();
    formData.append('brand', laptop.brand ?? '');
    formData.append('model', laptop.model ?? '');
    formData.append('specs', laptop.specs ?? '');
    formData.append('lap_condition', laptop.lap_condition ?? 'Good');
    formData.append('availability', String(laptop.availability ?? true));
    if (imageFile) {
      formData.append('image', imageFile); // backend param for update image is 'image'
    }

    return this.http.put<Laptop>(`${this.baseUrl}/${laptopId}`, formData);
  }

  deleteLaptop(laptopId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${laptopId}`);
  }
}
