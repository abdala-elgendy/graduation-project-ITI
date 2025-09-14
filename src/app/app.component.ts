import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { FeaturedArticleComponent } from './components/featured-article/featured-article.component';
import { LatestPostsComponent } from './components/latest-posts/latest-posts.component';
import { FeaturedPostsComponent } from './components/featured-posts/featured-posts.component';
import { AboutComponent } from './components/about/about.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    HeaderComponent,
    FooterComponent,
    FeaturedArticleComponent,
    LatestPostsComponent,
    FeaturedPostsComponent,
    AboutComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'graduation-project';
  currentView: 'home' | 'latest' | 'about' = 'home';

  onViewChange(view: 'home' | 'latest' | 'about') {
    this.currentView = view;
  }
}
