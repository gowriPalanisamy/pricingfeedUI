import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Pricing } from './pricing.model';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class PricingService {
  private base = 'http://localhost:8082/v1/api/pricingfeed';

  constructor(private http: HttpClient) {}

  search(filters?: any):Observable<any> {
    let params = new HttpParams();
    if (filters) {
    // This loop automatically adds storeId, sku, date, AND page/size
    Object.keys(filters).forEach(key => {
      const value = filters[key];
      // Only append if the value is not null/undefined to keep URL clean
      if (value !== null && value !== undefined && value !== '') {
        params = params.set(key, value.toString());
      }
    });
  }

  return this.http.get<any>(`${this.base}/search`, { params });
  }

  uploadCsv(file: File) {
    const form = new FormData();
    form.append('file', file);
    return this.http.post(`${this.base}/upload`, form,{
      responseType:'text'
    });

  }

  updatePricingRecord(id: number, data: Partial<Pricing>) {
    return this.http.put(`${this.base}/${id}`,  data);
  }
}