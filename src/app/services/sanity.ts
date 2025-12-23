import { Injectable } from '@angular/core';
import { createClient, type ClientConfig } from '@sanity/client';

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
}

@Injectable({
  providedIn: 'root'
})
export class SanityService {
  private client: any; 
  private hasConfig = false;

  constructor() {
    // Basic configuration 
    const config: ClientConfig = {
      projectId: 'your-project-id', 
      dataset: 'production',
      useCdn: true,
      apiVersion: '2023-05-03',
    };

    if (config.projectId !== 'your-project-id') {
      this.client = createClient(config);
      this.hasConfig = true;
    }
  }

  async fetchProjects(): Promise<Project[]> {
    if (!this.hasConfig) {
      console.warn('Sanity config missing, returning mock data.');
      return this.getMockProjects();
    }

    try {
      return await this.client.fetch(`*[_type == "project"]{
        title,
        description,
        tech,
        link
      }`);
    } catch (error) {
      console.error('Sanity fetch failed:', error);
      return this.getMockProjects();
    }
  }

  private getMockProjects(): Project[] {
    return [
      {
        title: 'al hadara',
        description: 'A django backend meant to automate the inner workings of the hadara institute from enrolling into a course to getting a certificate',
        tech: ['Django', 'postgres', 'django channels','redis','celery','docker'],
        link: 'https://github.com/omarfarroukh/alhadara'
      },
      {
        title: 'social media graphql',
        description: 'my journy with something new. developed with graphql for the api layer and a hybrid cassandra/postgres data layer',
        tech: ['Django', 'postgres','cassandra','redis','strawberry graphql','django channels','docker'],
        link: 'https://github.com/omarfarroukh/socialmedia'
      },
      {
        title: 'social media react',
        description: 'a frontend reactjs implementation for the social media graphql backend with video call capability using webrtc',
        tech: ['reactjs','apollo client','web rtc'],
        link: 'https://github.com/omarfarroukh/socialmedia-react'
      },
      {
        title: 'complaints management system',
        description: 'an asp.net core 8 clean architecture complaints management system focused on non-functional requirements and applying aop principals',
        tech: ['asp.net','entity framework','hangfire','signarR','postgres','redis','docker','firebase'],
        link: 'https://github.com/omarfarroukh/complaints-management-system'
      },
        {
        title: 'complaints management system frontend',
        description: 'an angular spa for the complaints system with multiple dashboards for different user types',
        tech: ['angular','nswag'],
        link: 'https://github.com/omarfarroukh/cms-angular'
      },
        {
        title: 'banking backend',
        description: 'a banking asp.net backend focused on implementing design patterns and clean architecture',
        tech: ['asp.net','entity framework','hangfire','signalR','mediatR','postgres','redis','docker','firebase'],
        link: 'https://github.com/omarfarroukh/cms-angular'
      },
    ];
  }
}
