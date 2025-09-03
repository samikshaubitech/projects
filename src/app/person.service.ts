import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PersonService {
  private baseUrl = 'http://localhost/test(php)/tasks.php';

  constructor(private http: HttpClient) {}


  getPersons(designation?: string): Observable<any[]> {
    let url = `${this.baseUrl}?action=persons`;
    if(designation){
      url += `&designation=${designation}`;
    }
    return this.http.get<any[]>(url);
  }

  getTasks(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}?action=list`);
  }

  addTask(task: string): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}?action=add`, { task });
  }


  updateTask(data: any): Observable<any> {
    return this.http.post<any>(`${this.baseUrl}?action=update`, data);
  }
}
