import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.interface';
import { ArticleCardComponent } from '../article-card/article-card.component';

@Component({
  selector: 'app-latest-posts',
  imports: [CommonModule, ArticleCardComponent],
  templateUrl: './latest-posts.component.html',
  styleUrl: './latest-posts.component.css'
})
export class LatestPostsComponent implements OnInit {
  latestPosts: Article[] = [];

  constructor(private articleService: ArticleService) {}

  ngOnInit() {
    this.latestPosts = this.articleService.getLatestPosts();
  }
}
