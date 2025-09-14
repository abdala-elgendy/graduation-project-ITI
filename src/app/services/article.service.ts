import { Injectable } from '@angular/core';
import { Article } from '../models/article.interface';

@Injectable({
  providedIn: 'root'
})
export class ArticleService {
  private articles: Article[] = [
    {
      id: 1,
      title: "JAPAN HOUSE OPENS IN MOUNTAINSIDE TO FOSTER PEAK CREATIVITY",
      category: "ILLUSTRATION",
      author: "BY RETA TORPHY",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop",
      excerpt: "Enim omittam qui id, ex quo atqui dictas complectitur. Nec ad timearn accusata, hinc justo falli id eum, ferri novum molestie eos cu.",
      date: new Date('2024-01-15'),
      featured: true
    },
    {
      id: 2,
      title: "HELMUT LANG CELEBRATES TAXI DRIVERS WORLDWIDE IN LATEST CAMPAIGN",
      category: "PHOTOGRAPHY",
      author: "BY ALESSANDRA ORTIZ",
      imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop",
      excerpt: "A celebration of taxi drivers around the world in this latest campaign.",
      date: new Date('2024-01-14'),
      featured: false
    },
    {
      id: 3,
      title: "BOWLCUT LAUNCH A NEW SUMMER COLLECTION THAT PAYS HOMAGE TO UK LEGENDS",
      category: "PHOTOGRAPHY",
      author: "BY ROSANNA ONDRICKA",
      imageUrl: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop",
      excerpt: "New summer collection inspired by UK legends and cultural heritage.",
      date: new Date('2024-01-13'),
      featured: false
    },
    {
      id: 4,
      title: "THOUSANDS OF PREVIOUSLY UNSEEN PHOTOGRAPHS BY ANDY WARHOL WILL BE MADE PUBLIC THIS AUTUMN",
      category: "PHOTOGRAPHY",
      author: "BY ANNIE LUDILWITZ",
      imageUrl: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=400&h=300&fit=crop",
      excerpt: "A treasure trove of Andy Warhol's unseen photographs to be revealed.",
      date: new Date('2024-01-12'),
      featured: false
    },
    {
      id: 5,
      title: "LONDON-BASED YINKA ILORI'S STORYTELLING FURNITURE",
      category: "INTERACTIVE DESIGN",
      author: "BY ANNIE LUDILWITZ",
      imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      excerpt: "Exploring the narrative power of furniture design.",
      date: new Date('2024-01-11'),
      featured: false
    },
    {
      id: 6,
      title: "ANONYMOUS ISRAELI ART COLLECTIVE BROKEN FINGAZ DIRECT MUSIC VIDEO FOR U2 AND BECK",
      category: "GRAPHIC DESIGN",
      author: "BY SIMEON BREKKE",
      imageUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
      excerpt: "Anonymous collective brings their unique vision to music video direction.",
      date: new Date('2024-01-10'),
      featured: false
    },
    {
      id: 7,
      title: "SUZANNE SAROFF'S METICULOUSLY ARRANGED PHOTOGRAPHS ALTER PERCEPTIONS",
      category: "ARCHITECTURE",
      author: "BY RETA TORPHY",
      imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=300&fit=crop",
      excerpt: "Photography that challenges and transforms our visual understanding.",
      date: new Date('2024-01-09'),
      featured: false
    },
    {
      id: 8,
      title: "ANU AMBASNA'S PLAYFUL ILLUSTRATIONS CELEBRATE CLUB CULTURE, BROWN BODIES AND PERFECT PAUNCHES",
      category: "GRAPHIC DESIGN",
      author: "BY LEO BARTELL",
      imageUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
      excerpt: "Celebrating diversity and joy in club culture through illustration.",
      date: new Date('2024-01-08'),
      featured: false
    },
    {
      id: 9,
      title: "A BRIEF HISTORY OF THE FIFA WORLD CUP LOGO",
      category: "GRAPHIC DESIGN",
      author: "BY CLEM ONDJEGHUD",
      imageUrl: "https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400&h=300&fit=crop",
      excerpt: "Tracing the evolution of one of the world's most recognizable logos.",
      date: new Date('2024-01-07'),
      featured: true
    },
    {
      id: 10,
      title: "NEED A GUIDE TO LA'S GRAPHIC DESIGN SCENE? SHOPLIFTERS' NEW ISSUE HAS GOT YOUR BACK",
      category: "GRAPHIC DESIGN",
      author: "BY ALESSANDRA ORTIZ",
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
      excerpt: "Your comprehensive guide to LA's vibrant graphic design community.",
      date: new Date('2024-01-06'),
      featured: true
    },
    {
      id: 11,
      title: "FRED ROWSON DIRECTS FILM FOR YEARS AND YEARS",
      category: "PHOTOGRAPHY",
      author: "BY FRED ROWSON",
      imageUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop",
      excerpt: "New film direction from the acclaimed filmmaker.",
      date: new Date('2024-01-05'),
      featured: true
    },
    {
      id: 12,
      title: "M&C SAATCHI AND FONTSMITH COLLABORATE ON FONT COLLECTION FOR CREATIVE AGENCIES",
      category: "ILLUSTRATION",
      author: "BY M&C SAATCHI",
      imageUrl: "https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400&h=300&fit=crop",
      excerpt: "A collaborative font collection designed specifically for creative agencies.",
      date: new Date('2024-01-04'),
      featured: true
    }
  ];

  constructor() { }

  getFeaturedArticle(): Article | undefined {
    return this.articles.find(article => article.featured && article.id === 1);
  }

  getLatestPosts(): Article[] {
    return this.articles.filter(article => !article.featured).slice(0, 6);
  }

  getFeaturedPosts(): Article[] {
    return this.articles.filter(article => article.featured && article.id !== 1).slice(0, 4);
  }

  getAllArticles(): Article[] {
    return this.articles;
  }

  getArticleById(id: number): Article | undefined {
    return this.articles.find(article => article.id === id);
  }
}
