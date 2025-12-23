import { Component, Input, Output, EventEmitter, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-win-window',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="win-window absolute shadow-lg" 
         [style.left.px]="posX" 
         [style.top.px]="posY"
         [style.width.px]="currentWidth"
         [style.height.px]="currentHeight"
         [style.z-index]="zIndex"
         [class.minimized]="isMinimized"
         [class.maximized]="isMaximized"
         (mousedown)="bringToFront($event)">
      
      <!-- Title Bar -->
      <div class="title-bar flex items-center justify-between px-1 py-0.5 select-none"
           [class.cursor-move]="!isMaximized"
           (mousedown)="startDrag($event)">
        <div class="flex items-center gap-1 flex-1 min-w-0">
          <span class="text-sm flex-shrink-0">{{ icon }}</span>
          <span class="text-white text-xs font-bold truncate">{{ title }}</span>
        </div>
        <div class="flex gap-0.5 flex-shrink-0 ml-2">
          <button class="win-btn" (click)="minimize($event)" title="Minimize">_</button>
          <button class="win-btn" (click)="toggleMaximize($event)" title="Maximize">{{ isMaximized ? '❐' : '☐' }}</button>
          <button class="win-btn close-btn" (click)="close($event)" title="Close">✕</button>
        </div>
      </div>
      
      <!-- Content -->
      <div class="window-content bg-white overflow-auto" [style.height.px]="currentHeight - 30">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: [`
    .win-window {
      border: 2px outset #dfdfdf;
      background: #c0c0c0;
      min-width: 200px;
      min-height: 100px;
    }
    .win-window.minimized {
      display: none;
    }
    .win-window.maximized {
      border: none;
    }
    .title-bar {
      background: linear-gradient(90deg, #000080 0%, #1084d0 100%);
      height: 24px;
    }
    .win-btn {
      width: 18px;
      height: 16px;
      background: #c0c0c0;
      border: 2px outset #dfdfdf;
      font-size: 10px;
      line-height: 10px;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
    }
    .win-btn:active {
      border-style: inset;
    }
    .close-btn:hover {
      background: #ff0000;
      color: white;
    }
    .window-content {
      border: 2px inset #dfdfdf;
      margin: 2px;
    }
  `]
})
export class WinWindowComponent implements OnDestroy {
  @Input() title = 'Window';
  @Input() icon = '📁';
  @Input() x = 100;
  @Input() y = 50;
  @Input() width = 400;
  @Input() height = 300;
  @Input() zIndex = 10;
  @Input() windowId = '';
  
  @Output() onClose = new EventEmitter<string>();
  @Output() onMinimize = new EventEmitter<string>();
  @Output() onFocus = new EventEmitter<string>();
  
  @Input() isMinimized = false;
  isMaximized = false;
  
  // Current position/size (can differ from inputs when dragged/maximized)
  posX = 0;
  posY = 0;
  currentWidth = 0;
  currentHeight = 0;
  
  private savedState = { x: 0, y: 0, width: 0, height: 0 };
  private isDragging = false;
  private dragOffsetX = 0;
  private dragOffsetY = 0;
  
  private boundOnDrag: (e: MouseEvent) => void;
  private boundStopDrag: () => void;

  constructor(private cdr: ChangeDetectorRef) {
    this.boundOnDrag = this.onDrag.bind(this);
    this.boundStopDrag = this.stopDrag.bind(this);
  }

  ngOnInit() {
    this.posX = this.x;
    this.posY = this.y;
    this.currentWidth = this.width;
    this.currentHeight = this.height;
    
    document.addEventListener('mousemove', this.boundOnDrag);
    document.addEventListener('mouseup', this.boundStopDrag);
  }

  ngOnDestroy() {
    document.removeEventListener('mousemove', this.boundOnDrag);
    document.removeEventListener('mouseup', this.boundStopDrag);
  }

  startDrag(event: MouseEvent) {
    // Don't start drag if clicking buttons
    if ((event.target as HTMLElement).closest('button')) return;
    if (this.isMaximized) return;
    
    event.preventDefault();
    this.isDragging = true;
    this.dragOffsetX = event.clientX - this.posX;
    this.dragOffsetY = event.clientY - this.posY;
  }

  onDrag(event: MouseEvent) {
    if (!this.isDragging) return;
    
    this.posX = event.clientX - this.dragOffsetX;
    this.posY = Math.max(0, event.clientY - this.dragOffsetY);
    this.cdr.detectChanges();
  }

  stopDrag() {
    this.isDragging = false;
  }

  minimize(event: MouseEvent) {
    event.stopPropagation();
    this.onMinimize.emit(this.windowId);
  }

  restore() {
    this.isMinimized = false;
  }

  toggleMaximize(event: MouseEvent) {
    event.stopPropagation();
    
    if (this.isMaximized) {
      // Restore
      this.posX = this.savedState.x;
      this.posY = this.savedState.y;
      this.currentWidth = this.savedState.width;
      this.currentHeight = this.savedState.height;
      this.isMaximized = false;
    } else {
      // Save and maximize
      this.savedState = { 
        x: this.posX, 
        y: this.posY, 
        width: this.currentWidth, 
        height: this.currentHeight 
      };
      this.posX = 0;
      this.posY = 0;
      // Account for being inside the 3D container (800x600)
      this.currentWidth = 800;
      this.currentHeight = 560; // Leave room for taskbar
      this.isMaximized = true;
    }
  }

  close(event: MouseEvent) {
    event.stopPropagation();
    this.onClose.emit(this.windowId);
  }

  bringToFront(event: MouseEvent) {
    this.onFocus.emit(this.windowId);
  }
}
