import { Component, ElementRef, ViewChild, AfterViewInit, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { FormsModule } from '@angular/forms';
import { SanityService, Project } from '../services/sanity';

interface HistoryLine {
  text: string;
  isHtml?: boolean;
}

@Component({
  selector: 'app-terminal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './terminal.html',
  styleUrls: ['./terminal.css']
})
export class TerminalComponent implements AfterViewInit, OnInit {
  @ViewChild('scrollContainer') private scrollContainer!: ElementRef;
  @ViewChild('cmdInput') private cmdInput!: ElementRef;

  history: HistoryLine[] = [];
  inputVal = '';
  isBooting = true;
  inputDisabled = true;

  // Command history navigation
  commandHistory: string[] = [];
  historyIndex = -1;

  constructor(private sanity: SanityService) {}

  ngOnInit() {
    this.runBootSequence();
  }

  ngAfterViewInit() {
    // Focus will be set after boot
  }

  async runBootSequence() {
    const bootLines = [
      'BIOS v2.4.1 - Retro Systems Inc.',
      'Checking memory... 640K OK',
      'Detecting drives... HDD0: 20MB',
      'Loading RetroOS...',
      '',
      '████████████████████████████████',
      '',
      'RetroOS v1.0 loaded successfully.',
      'Type "help" to see available commands.',
      ''
    ];

    for (const line of bootLines) {
      await this.typewriterLine(line, 30);
      await this.delay(100);
    }

    this.isBooting = false;
    this.inputDisabled = false;
    setTimeout(() => this.cmdInput?.nativeElement.focus(), 50);
  }

  async typewriterLine(text: string, speed: number = 20): Promise<void> {
    if (text === '') {
      this.history.push({ text: '' });
      this.scrollToBottom();
      return;
    }
    
    this.history.push({ text: '' });
    const idx = this.history.length - 1;
    
    for (let i = 0; i <= text.length; i++) {
      this.history[idx] = { text: text.substring(0, i) };
      this.scrollToBottom();
      await this.delay(speed);
    }
  }

  addLine(text: string) {
    this.history.push({ text });
    this.scrollToBottom();
  }

  addHtmlLine(html: string) {
    this.history.push({ text: html, isHtml: true });
    this.scrollToBottom();
  }

  delay(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  scrollToBottom(): void {
    try {
      this.scrollContainer.nativeElement.scrollTop = this.scrollContainer.nativeElement.scrollHeight;
    } catch(err) { }
  }

  @HostListener('document:click')
  onClick() {
    if (!this.inputDisabled) {
      this.cmdInput?.nativeElement.focus();
    }
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (this.commandHistory.length > 0 && this.historyIndex < this.commandHistory.length - 1) {
        this.historyIndex++;
        this.inputVal = this.commandHistory[this.commandHistory.length - 1 - this.historyIndex];
      }
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (this.historyIndex > 0) {
        this.historyIndex--;
        this.inputVal = this.commandHistory[this.commandHistory.length - 1 - this.historyIndex];
      } else if (this.historyIndex === 0) {
        this.historyIndex = -1;
        this.inputVal = '';
      }
    }
  }

  async handleEnter() {
    const cmd = this.inputVal.trim();
    this.addLine(`> ${this.inputVal}`);
    
    if (cmd) {
      this.commandHistory.push(cmd);
    }
    this.historyIndex = -1;
    this.inputVal = '';
    
    if (cmd) {
      await this.processCommand(cmd.toLowerCase());
    }
  }

  async processCommand(cmd: string) {
    this.inputDisabled = true;

    switch (cmd) {
      case 'help':
        await this.typewriterLine('Available commands:', 15);
        await this.typewriterLine(' - about    : Who am I?', 10);
        await this.typewriterLine(' - skills   : My tech stack', 10);
        await this.typewriterLine(' - projects : My work', 10);
        await this.typewriterLine(' - clear    : Clear screen', 10);
        await this.typewriterLine(' - help     : This menu', 10);
        break;
      case 'about':
        await this.typewriterLine('Subject: Omar Farroukh', 15);
        await this.typewriterLine('Role: Full Stack Developer', 15);
        await this.typewriterLine('Mission: Building robust web applications.', 15);
        break;
      case 'skills':
        await this.typewriterLine('Frontend: Angular, React, Three.js, Tailwind', 10);
        await this.typewriterLine('Backend: Django, ASP.NET Core', 10);
        await this.typewriterLine('Databases: PostgreSQL, Redis, Cassandra', 10);
        await this.typewriterLine('Tools: Docker, Git, Celery, Hangfire', 10);
        break;
      case 'clear':
        this.history = [];
        break;
      case 'projects':
        await this.typewriterLine('Fetching projects...', 20);
        const projects = await this.sanity.fetchProjects();
        for (const p of projects) {
          await this.typewriterLine(`---------------------------`, 5);
          await this.typewriterLine(`[${p.title.toUpperCase()}]`, 15);
          await this.typewriterLine(`${p.description}`, 10);
          await this.typewriterLine(`Tech: ${p.tech.join(', ')}`, 10);
          if (p.link) {
            this.addHtmlLine(`<a href="${p.link}" target="_blank" rel="noopener" class="underline hover:text-white transition-colors">→ ${p.link}</a>`);
          }
        }
        await this.typewriterLine(`---------------------------`, 5);
        break;
      default:
        await this.typewriterLine(`Unknown command: "${cmd}". Type "help" for valid commands.`, 15);
    }

    this.inputDisabled = false;
    setTimeout(() => this.cmdInput?.nativeElement.focus(), 50);
  }
}
