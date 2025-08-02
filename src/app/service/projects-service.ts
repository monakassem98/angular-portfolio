import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';
import { iProjects } from '../models/iprojects';

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private api = 'assets/data/data.json';

  constructor(private http: HttpClient) {}

  getAllProjects() {
    return this.http.get(this.api);
  }

  getHTMl(): Observable<iProjects[]> {
    return this.http
      .get<{ projects: iProjects[] }>(this.api)
      .pipe(map((data) => data.projects.filter((p) => p.category === 'html')));
  }

  getJS(): Observable<iProjects[]> {
    return this.http
      .get<{ projects: iProjects[] }>(this.api)
      .pipe(map((data) => data.projects.filter((p) => p.category === 'js')));
  }
}
