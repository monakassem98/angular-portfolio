import { Component, OnInit } from '@angular/core';
import { TabsModule } from 'primeng/tabs';
import { iProjects, tech } from '../../models/iprojects';
import { ProjectsService } from '../../service/projects-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  imports: [TabsModule, CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects implements OnInit {
  projects: iProjects[] | undefined;
  html: iProjects[] | undefined;
  js: iProjects[] | undefined;
  errorMessage: string = '';

  constructor(private projectService: ProjectsService) {}

  ngOnInit() {
    this.getAllProjets();
    this.getHTMl();
    this.getJS();
  }

  getAllProjets() {
    this.projectService.getAllProjects().subscribe((res: any) => {
      console.log('Full response:', res); // Log the entire response
      console.log('Projects array:', res.projects);
      this.projects = res.projects;
    });
  }

  getHTMl() {
    this.projectService.getHTMl().subscribe({
      next: (data) => {
        this.html = data;
      },
      error: (err) => {
        this.errorMessage =
          'Failed to fetch gifts. Please check the console for details.';
        console.error('Error fetching gifts:', err);
      },
    });
  }

  getJS() {
    this.projectService.getJS().subscribe((res) => {
      this.js = res;
    });
  }
}
