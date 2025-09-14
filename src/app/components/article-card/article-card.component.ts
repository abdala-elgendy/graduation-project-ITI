import { Component, Input } from '@angular/core';
import { Article } from '../../models/article.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-article-card',
  imports: [CommonModule],
  templateUrl: './article-card.component.html',
  styleUrl: './article-card.component.css'
})
export class ArticleCardComponent {
  @Input() article!: Article;
  @Input() size: 'small' | 'medium' | 'large' = 'medium';
}
