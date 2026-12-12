import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Census } from './Census';

@Injectable({ providedIn: 'root' })
export class CrudService {
  private api = 'http://localhost:8000/api';
  constructor(private http: HttpClient) { }
  GetRecords() { return this.http.get<Census[]>(this.api); }
  GetRecord(id: string) { return this.http.get<Census>(`${this.api}/read-census/${id}`); }
  AddRecord(data: Census) { return this.http.post<Census>(`${this.api}/add-census`, data); }
  UpdateRecord(id: string, data: Census) { return this.http.put<Census>(`${this.api}/update-census/${id}`, data); }
  DeleteRecord(id: string) { return this.http.delete(`${this.api}/delete-census/${id}`); }
}
