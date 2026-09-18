import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MovieService } from '../../services/movie';

@Component({
  selector: 'app-movie-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css'
})
export class MovieDetail {

  movie: any;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService
  ) {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.movie = this.movieService.getItemById(id);
  }

}

