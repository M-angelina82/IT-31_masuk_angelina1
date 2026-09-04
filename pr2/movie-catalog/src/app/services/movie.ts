import { Injectable, signal } from '@angular/core';

export interface Movie {
  id: number;
  title: string;
  year: number;
  rating: number;
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private movies = signal<Movie[]>([
    {
      id: 1,
      title: 'Interstellar',
      year: 2014,
      rating: 9
    },
    {
      id: 2,
      title: 'Avatar',
      year: 2009,
      rating: 8
    },
    {
      id: 3,
      title: 'Titanic',
      year: 1997,
      rating: 7
    }
  ]);

  getMovies(): Movie[] {
    return this.movies();
  }

  addMovie(title: string, year: number, rating: number): void {
    const currentMovies = this.movies();

    const newId = currentMovies.length > 0
      ? Math.max(...currentMovies.map(movie => movie.id)) + 1
      : 1;

    const newMovie: Movie = {
      id: newId,
      title: title,
      year: year,
      rating: rating
    };

    this.movies.update(movies => [...movies, newMovie]);
  }

  removeMovie(id: number): void {
    this.movies.update(movies =>
      movies.filter(movie => movie.id !== id)
    );
  }
}