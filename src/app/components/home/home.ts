import { ViewportScroller } from '@angular/common';
import {
  Component,
  ElementRef,
  HostListener,
  AfterViewInit,
} from '@angular/core';
import {
  animate,
  state,
  style,
  transition,
  trigger,
  query,
  stagger,
} from '@angular/animations';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
  animations: [
    // ... h1Animation remains the same or can be removed if not needed
    trigger('h1Animation', [
      state(
        'in',
        style({
          transform: 'translateY(0)',
          opacity: 1,
        })
      ),
      transition('void => *', [
        style({
          transform: 'translateY(-100%)',
          opacity: 0,
        }),
        animate('1s ease-out'),
      ]),
    ]),

    // New animation for the p tag to appear letter by letter
    trigger('pAnimation', [
      transition('void => *', [
        query(
          '.letter',
          [
            style({ opacity: 0, transform: 'scale(0)' }),
            stagger('50ms', [
              animate(
                '2.5s ease-out',
                style({ opacity: 1, transform: 'scale(1)' })
              ),
            ]),
          ],
          { optional: true }
        ),
      ]),
    ]),
  ],
})
export class Home implements AfterViewInit {
  paragraphText =
    'Building a successful product is a challenge. I am highly energetic in user experience design, interfaces and web development.';
  wrappedParagraphText: string;

  constructor(
    private viewPortScroller: ViewportScroller,
    private el: ElementRef
  ) {
    this.wrappedParagraphText = this.wrapLetters(this.paragraphText);
  }

  // Helper function to wrap each letter in a span
  private wrapLetters(text: string): string {
    return text
      .split('')
      .map((letter) => {
        // Preserve spaces
        if (letter === ' ') {
          return ' ';
        }
        return `<span class="letter">${letter}</span>`;
      })
      .join('');
  }

  public onClick(elementId: string) {
    this.viewPortScroller.scrollToAnchor(elementId);
  }

  ngAfterViewInit(): void {}

  // start btn animation
  isLoaded = false;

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
