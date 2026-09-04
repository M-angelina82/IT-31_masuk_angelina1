import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MovieService, Movie } from './services/movie';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  title = '';
  year: number | null = null;
  rating: number | null = null;

  constructor(private movieService: MovieService) {}

  get movies(): Movie[] {
    return this.movieService.getMovies();
  }

  addMovie(): void {
    if (
      this.title.trim() === '' ||
      this.year === null ||
      this.rating === null
    ) {
      return;
    }

    this.movieService.addMovie(
      this.title,
      this.year,
      this.rating
    );

    this.title = '';
    this.year = null;
    this.rating = null;
  }

  removeMovie(id: number): void {
    this.movieService.removeMovie(id);
  }
}