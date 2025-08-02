import { Component, ElementRef, HostListener } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule, ViewportScroller } from '@angular/common';
@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  isSidebarOpen: boolean = false;
  isLoaded = false;

  toggleSidebar() {
    this.isSidebarOpen = true;
  }
  closeSideBar() {
    this.isSidebarOpen = false;
  }

  constructor(
    private viewPortScroller: ViewportScroller,
    private el: ElementRef
  ) {}
  public onClick(elementId: string) {
    this.viewPortScroller.scrollToAnchor(elementId);
  }

  // animation
  @HostListener('window:load', [])
  onWindowLoad() {
    this.checkLoad();
  }

  checkLoad() {
    const componentPosition = this.el.nativeElement.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    const triggerPoint = windowHeight * 0.75;

    if (componentPosition < triggerPoint) {
      this.isLoaded = true;
    } else {
      this.isLoaded = false;
    }
  }
}
