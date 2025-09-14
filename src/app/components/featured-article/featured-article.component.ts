import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ArticleService } from '../../services/article.service';
import { Article } from '../../models/article.interface';

@Component({
  selector: 'app-featured-article',
  imports: [CommonModule],
  templateUrl: './featured-article.component.html',
  styleUrl: './featured-article.component.css'
})
export class FeaturedArticleComponent implements OnInit {
  featuredArticle: Article | undefined;

  constructor(private articleService: ArticleService) {}

  ngOnInit() {
    this.featuredArticle = this.articleService.getFeaturedArticle();
  }
}
