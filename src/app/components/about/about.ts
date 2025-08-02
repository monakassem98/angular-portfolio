import { Component, ElementRef, HostListener } from '@angular/core';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { ButtonModule } from 'primeng/button';
import { ProgressBar } from 'primeng/progressbar';

@Component({
  selector: 'app-about',
  imports: [MatProgressBarModule, ButtonModule, ProgressBar],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  isScrolled = false;
  constructor(private el: ElementRef) {}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.checkScroll();
  }

  checkScroll() {
    const componentPosition = this.el.nativeElement.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    const triggerPoint = windowHeight * 0.75;

    if (componentPosition < triggerPoint) {
      this.isScrolled = true;
    } else {
      this.isScrolled = false;
    }
  }
}
