import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.interface';
import { ArticleCardComponent } from '../article-card/article-card.component';

@Component({
  selector: 'app-featured-posts',
  imports: [CommonModule, ArticleCardComponent],
  templateUrl: './featured-posts.component.html',
  styleUrl: './featured-posts.component.css'
})
export class FeaturedPostsComponent implements OnInit {
  featuredPosts: Article[] = [];

  constructor(private articleService: ArticleService) {}

  ngOnInit() {
    this.featuredPosts = this.articleService.getFeaturedPosts();
  }
}
