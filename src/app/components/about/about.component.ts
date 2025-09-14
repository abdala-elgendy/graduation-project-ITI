import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

interface TeamMember {
  name: string;
  position: string;
  image: string;
}

@Component({
  selector: 'app-about',
  imports: [CommonModule, RouterModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css'
})
export class AboutComponent {
  @Output() viewChange = new EventEmitter<'home' | 'latest' | 'about'>();

  teamMembers: TeamMember[] = [
    {
      name: 'Simeon Peterson',
      position: 'Co-founder, Editor in Chief',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Simeon Brekke',
      position: 'Co-founder, Partner',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Annie Lueilwitz',
      position: 'Managing Editor',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Reta Torphy',
      position: 'Managing Editor',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Leo Bartell',
      position: 'Editor',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Clem Onojeghuo',
      position: 'Senior Writer',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Michal Legros',
      position: 'Senior Writer',
      image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Rosanna Ondricka',
      position: 'Writer',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Alessandra Ortiz',
      position: 'Writer',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&h=300&fit=crop&crop=face'
    },
    {
      name: 'Coby Gottlieb',
      position: 'Writer',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=300&fit=crop&crop=face'
    }
  ];

  navigateToHome() {
    this.viewChange.emit('home');
  }

  navigateToLatest() {
    this.viewChange.emit('latest');
  }
}
