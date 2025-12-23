import { Component, ViewChildren, QueryList, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WinWindowComponent } from '../win-window/win-window';
import { TaskbarComponent, TaskbarWindow } from '../taskbar/taskbar';
import { SanityService, Project } from '../services/sanity';

interface DesktopIcon {
  id: string;
  title: string;
  icon: string;
}

interface OpenWindow {
  id: string;
  title: string;
  icon: string;
  type: 'about' | 'projects' | 'skills' | 'contact';
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
}

@Component({
  selector: 'app-desktop',
  standalone: true,
  imports: [CommonModule, WinWindowComponent, TaskbarComponent],
  template: `
    <!-- Boot Screen -->
    <div *ngIf="isBooting" class="boot-screen fixed inset-0 bg-black flex flex-col items-center justify-center z-[9999]">
      <div class="text-center">
        <!-- Windows Logo -->
        <div class="mb-8">
          <div class="text-6xl mb-4">🪟</div>
          <div class="text-white text-3xl font-bold tracking-wider" style="font-family: 'Times New Roman', serif;">
            <span class="text-red-500">Omar</span><span class="text-green-500">Farroukh</span>
          </div>
        </div>
        
        <!-- Loading Bar -->
        <div class="w-64 h-6 border-2 border-gray-600 bg-gray-900 p-1 mx-auto">
          <div class="loading-bar h-full bg-blue-600" [style.width.%]="bootProgress"></div>
        </div>
        
        <!-- Boot Messages -->
        <div class="mt-6 text-gray-400 font-mono text-sm h-20">
          <p *ngFor="let msg of bootMessages" class="animate-pulse">{{ msg }}</p>
        </div>
      </div>
    </div>

    <!-- Desktop Background -->
    <div *ngIf="!isBooting" class="desktop w-full h-full overflow-hidden relative select-none"
         style="background: #008080;">
      
      <!-- Desktop Icons -->
      <div class="icons-container p-4 flex flex-col gap-4 items-start">
        <div *ngFor="let icon of desktopIcons; let i = index" 
             class="desktop-icon flex flex-col items-center gap-1 p-2 rounded cursor-pointer w-20"
             [style.animation-delay.ms]="i * 100"
             [class.icon-appear]="!isBooting"
             (dblclick)="openWindow(icon.id)"
             (click)="selectIcon(icon.id)"
             [class.selected]="selectedIcon === icon.id">
          <span class="text-4xl">{{ icon.icon }}</span>
          <span class="text-white text-xs text-center leading-tight drop-shadow-md">{{ icon.title }}</span>
        </div>
      </div>
      
      <!-- Windows -->
      <ng-container *ngFor="let win of openWindows">
        <app-win-window
          [title]="win.title"
          [icon]="win.icon"
          [x]="win.x"
          [y]="win.y"
          [width]="win.width"
          [height]="win.height"
          [zIndex]="win.zIndex"
          [windowId]="win.id"
          [isMinimized]="win.isMinimized"
          (onClose)="closeWindow($event)"
          (onMinimize)="minimizeWindow($event)"
          (onFocus)="focusWindow($event)">
          
          <!-- About Window Content -->
          <div *ngIf="win.type === 'about'" class="p-4 font-sans text-sm">
            <div class="flex gap-4 items-start">
              <span class="text-6xl">👤</span>
              <div>
                <h2 class="text-xl font-bold mb-2">Omar Farroukh</h2>
                <p class="text-gray-700 mb-2">Full Stack Developer</p>
                <hr class="my-3">
                <p class="text-gray-600 leading-relaxed">
                  Passionate about building robust web applications with clean architecture.
                  Experienced in Django, ASP.NET Core, Angular, and React.
                </p>
              </div>
            </div>
          </div>
          
          <!-- Skills Window Content -->
          <div *ngIf="win.type === 'skills'" class="p-4 font-sans text-sm">
            <div class="grid grid-cols-2 gap-4">
              <div class="border-2 inset p-2 bg-gray-50">
                <h3 class="font-bold mb-2 text-blue-800">Frontend</h3>
                <ul class="text-xs space-y-1">
                  <li>✓ Angular</li>
                  <li>✓ React</li>
                  <li>✓ Three.js</li>
                  <li>✓ Tailwind CSS</li>
                </ul>
              </div>
              <div class="border-2 inset p-2 bg-gray-50">
                <h3 class="font-bold mb-2 text-blue-800">Backend</h3>
                <ul class="text-xs space-y-1">
                  <li>✓ Django</li>
                  <li>✓ ASP.NET Core</li>
                  <li>✓ Node.js</li>
                  <li>✓ GraphQL</li>
                </ul>
              </div>
              <div class="border-2 inset p-2 bg-gray-50">
                <h3 class="font-bold mb-2 text-blue-800">Databases</h3>
                <ul class="text-xs space-y-1">
                  <li>✓ PostgreSQL</li>
                  <li>✓ Redis</li>
                  <li>✓ Cassandra</li>
                </ul>
              </div>
              <div class="border-2 inset p-2 bg-gray-50">
                <h3 class="font-bold mb-2 text-blue-800">Tools</h3>
                <ul class="text-xs space-y-1">
                  <li>✓ Docker</li>
                  <li>✓ Git</li>
                  <li>✓ Celery/Hangfire</li>
                </ul>
              </div>
            </div>
          </div>
          
          <!-- Projects Window Content -->
          <div *ngIf="win.type === 'projects'" class="p-2 font-sans text-sm h-full overflow-auto">
            <div *ngIf="projects.length === 0" class="p-4 text-center text-gray-500">
              Loading projects...
            </div>
            <div class="space-y-2">
              <div *ngFor="let project of projects" 
                   class="border-2 outset p-3 bg-gray-50 hover:bg-blue-50 cursor-pointer"
                   (click)="openProjectLink(project.link)">
                <div class="flex items-start gap-2">
                  <span class="text-lg flex-shrink-0">📁</span>
                  <div class="flex-1 min-w-0">
                    <h3 class="font-bold text-blue-800 text-sm capitalize">{{ project.title }}</h3>
                    <p class="text-xs text-gray-600 mt-1 leading-relaxed">{{ project.description }}</p>
                    <div class="flex flex-wrap gap-1 mt-2">
                      <span *ngFor="let tech of project.tech" 
                            class="bg-blue-100 text-blue-800 px-1.5 py-0.5 text-[10px] rounded">{{ tech }}</span>
                    </div>
                    <div *ngIf="project.link" class="mt-2 text-blue-600 text-xs underline">View on GitHub →</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Contact Window Content -->
          <div *ngIf="win.type === 'contact'" class="p-4 font-sans text-sm">
            <h3 class="font-bold mb-4">Get in Touch</h3>
            <div class="space-y-3">
              <a href="https://github.com/omarfarroukh" target="_blank" 
                 class="flex items-center gap-3 p-2 border-2 outset hover:bg-blue-50">
                <span class="text-2xl">🐙</span>
                <span class="text-blue-600 underline">GitHub</span>
              </a>
              <a href="https://linkedin.com/in/omarfarroukh" target="_blank" 
                 class="flex items-center gap-3 p-2 border-2 outset hover:bg-blue-50">
                <span class="text-2xl">💼</span>
                <span class="text-blue-600 underline">LinkedIn</span>
              </a>
              <a href="mailto:omarfarroukh2002@gmail.com" 
                 class="flex items-center gap-3 p-2 border-2 outset hover:bg-blue-50">
                <span class="text-2xl">📧</span>
                <span class="text-blue-600 underline">Email</span>
              </a>
            </div>
          </div>
          
        </app-win-window>
      </ng-container>
      
      <!-- Taskbar -->
      <app-taskbar 
        [windows]="taskbarWindows"
        [activeWindowId]="activeWindowId"
        (onWindowClick)="onTaskbarWindowClick($event)">
      </app-taskbar>
    </div>
  `,
  styles: [`
    .boot-screen {
      font-family: 'Segoe UI', Tahoma, sans-serif;
    }
    .loading-bar {
      transition: width 0.3s ease;
      background: repeating-linear-gradient(
        90deg,
        #0000aa 0px,
        #0000aa 8px,
        #000088 8px,
        #000088 10px
      );
    }
    .desktop-icon {
      transition: background 0.1s, transform 0.2s;
      opacity: 0;
      animation: iconAppear 0.3s ease forwards;
    }
    .desktop-icon:hover {
      background: rgba(255,255,255,0.1);
    }
    .desktop-icon.selected {
      background: rgba(0,0,128,0.5);
    }
    @keyframes iconAppear {
      from {
        opacity: 0;
        transform: scale(0.8) translateY(10px);
      }
      to {
        opacity: 1;
        transform: scale(1) translateY(0);
      }
    }
    .inset {
      border-style: inset;
    }
    .outset {
      border-style: outset;
    }
  `]
})
export class DesktopComponent implements OnInit {
  @ViewChildren(WinWindowComponent) windowComponents!: QueryList<WinWindowComponent>;
  
  // Boot sequence state
  isBooting = true;
  bootProgress = 0;
  bootMessages: string[] = [];
  
  desktopIcons: DesktopIcon[] = [
    { id: 'about', title: 'About Me', icon: '👤' },
    { id: 'projects', title: 'My Projects', icon: '📁' },
    { id: 'skills', title: 'Skills', icon: '💻' },
    { id: 'contact', title: 'Contact', icon: '📧' },
    { id: 'recycle', title: 'Recycle Bin', icon: '🗑️' },
  ];
  
  openWindows: OpenWindow[] = [];
  projects: Project[] = [];
  selectedIcon: string | null = null;
  activeWindowId = '';
  private nextZIndex = 100;
  
  constructor(private sanity: SanityService, private cdr: ChangeDetectorRef, private ngZone: NgZone) {}

  ngOnInit() {
    this.runBootSequence();
    this.loadProjects();
  }
  
  async runBootSequence() {
    const bootSteps = [
      { msg: 'Starting Windows 98...', progress: 10 },
      { msg: 'Loading system files...', progress: 25 },
      { msg: 'Initializing drivers...', progress: 40 },
      { msg: 'Loading portfolio data...', progress: 55 },
      { msg: 'Preparing desktop environment...', progress: 70 },
      { msg: 'Loading user profile...', progress: 85 },
      { msg: 'Welcome, Visitor!', progress: 100 },
    ];
    
    for (const step of bootSteps) {
      this.ngZone.run(() => {
        this.bootMessages = [step.msg];
        this.bootProgress = step.progress;
        this.cdr.detectChanges();
      });
      await this.delay(400 + Math.random() * 300);
    }
    
    await this.delay(500);
    this.ngZone.run(() => {
      this.isBooting = false;
      this.cdr.detectChanges();
    });
  }
  
  delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  
  async loadProjects() {
    this.projects = await this.sanity.fetchProjects();
  }
  
  selectIcon(id: string) {
    this.selectedIcon = id;
  }
  
  openWindow(id: string) {
    const existing = this.openWindows.find(w => w.id === id);
    if (existing) {
      existing.isMinimized = false;
      this.focusWindow(id);
      return;
    }
    
    const iconData = this.desktopIcons.find(i => i.id === id);
    if (!iconData) return;
    
    if (id === 'recycle') {
      alert('The Recycle Bin is empty!');
      return;
    }
    
    const win: OpenWindow = {
      id,
      title: iconData.title,
      icon: iconData.icon,
      type: id as any,
      x: 80 + this.openWindows.length * 25,
      y: 40 + this.openWindows.length * 25,
      width: id === 'projects' ? 450 : 350,
      height: id === 'projects' ? 350 : 280,
      zIndex: this.nextZIndex++,
      isMinimized: false
    };
    
    this.openWindows.push(win);
    this.activeWindowId = id;
  }
  
  closeWindow(id: string) {
    this.openWindows = this.openWindows.filter(w => w.id !== id);
    if (this.activeWindowId === id) {
      this.activeWindowId = this.openWindows.length > 0 ? this.openWindows[this.openWindows.length - 1].id : '';
    }
  }
  
  minimizeWindow(id: string) {
    const win = this.openWindows.find(w => w.id === id);
    if (win) {
      win.isMinimized = true;
    }
  }
  
  focusWindow(id: string) {
    const win = this.openWindows.find(w => w.id === id);
    if (win) {
      win.zIndex = this.nextZIndex++;
      win.isMinimized = false;
      this.activeWindowId = id;
    }
  }
  
  onTaskbarWindowClick(id: string) {
    const win = this.openWindows.find(w => w.id === id);
    if (win) {
      if (win.isMinimized) {
        win.isMinimized = false;
        this.focusWindow(id);
      } else if (this.activeWindowId === id) {
        win.isMinimized = true;
      } else {
        this.focusWindow(id);
      }
    }
  }
  
  get taskbarWindows(): TaskbarWindow[] {
    return this.openWindows.map(w => ({
      id: w.id,
      title: w.title,
      icon: w.icon,
      isMinimized: w.isMinimized
    }));
  }
  
  openProjectLink(link?: string) {
    if (link) {
      window.open(link, '_blank');
    }
  }
}
