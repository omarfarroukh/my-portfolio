import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TaskbarWindow {
  id: string;
  title: string;
  icon: string;
  isMinimized: boolean;
}

@Component({
  selector: 'app-taskbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="taskbar fixed bottom-0 left-0 right-0 h-10 flex items-center px-1 gap-1">
      <!-- Start Button -->
      <button class="start-btn flex items-center gap-1 px-2 h-7 font-bold text-sm"
              (click)="toggleStartMenu()">
        <span class="text-base">🪟</span>
        <span>Start</span>
      </button>
      
      <!-- Divider -->
      <div class="h-6 w-px bg-gray-500 mx-1"></div>
      
      <!-- Open Windows -->
      <div class="flex-1 flex gap-1 overflow-x-auto">
        <button *ngFor="let win of windows" 
                class="task-btn flex items-center gap-1 px-2 h-7 text-xs min-w-24 max-w-40 truncate"
                [class.active]="win.id === activeWindowId"
                (click)="onWindowClick.emit(win.id)">
          <span>{{ win.icon }}</span>
          <span class="truncate">{{ win.title }}</span>
        </button>
      </div>
      
      <!-- System Tray -->
      <div class="tray flex items-center gap-2 px-2 h-7 text-xs">
        <span>🔊</span>
        <span class="font-mono">{{ currentTime }}</span>
      </div>
    </div>
  `,
  styles: [`
    .taskbar {
      background: #c0c0c0;
      border-top: 2px outset #dfdfdf;
      z-index: 9999;
    }
    .start-btn {
      background: #c0c0c0;
      border: 2px outset #dfdfdf;
    }
    .start-btn:active {
      border-style: inset;
    }
    .task-btn {
      background: #c0c0c0;
      border: 2px outset #dfdfdf;
    }
    .task-btn.active {
      border-style: inset;
      background: #a0a0a0;
    }
    .tray {
      background: #c0c0c0;
      border: 2px inset #dfdfdf;
    }
  `]
})
export class TaskbarComponent {
  @Input() windows: TaskbarWindow[] = [];
  @Input() activeWindowId = '';
  @Output() onWindowClick = new EventEmitter<string>();
  @Output() onStartClick = new EventEmitter<void>();
  
  currentTime = '';
  showStartMenu = false;
  
  constructor() {
    this.updateTime();
    setInterval(() => this.updateTime(), 1000);
  }
  
  updateTime() {
    const now = new Date();
    this.currentTime = now.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    });
  }
  
  toggleStartMenu() {
    this.showStartMenu = !this.showStartMenu;
    this.onStartClick.emit();
  }
}
