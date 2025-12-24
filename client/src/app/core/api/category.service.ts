  import { Injectable } from '@angular/core';
  import { HttpClient } from '@angular/common/http';
  import { map, Observable } from 'rxjs';
  import { Category } from '../model/auth.model';

  @Injectable({ providedIn: 'root' })
  export class CategoryService {
    private apiUrl = 'http://localhost:4000/categories';

    constructor(private http: HttpClient) {}

    getCategories(): Observable<Category[]> {
      return this.http.get<{ data: Category[] }>(`${this.apiUrl}`).pipe(map(res => res.data));
    }

    createCategory(category: Category): Observable<Category> {
      return this.http.post<Category>(`${this.apiUrl}`, category);
    }

    updateCategory(id: string, category: Category): Observable<Category> {
      return this.http.put<Category>(`${this.apiUrl}/${id}`, category);
    }

    deleteCategory(id: string): Observable<void> {
      return this.http.delete<void>(`${this.apiUrl}/${id}`);
    }
  }
