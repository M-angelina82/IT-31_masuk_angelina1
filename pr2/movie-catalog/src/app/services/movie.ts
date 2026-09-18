import { Injectable, signal } from '@angular/core';

export interface Movie {
  id: number;
  title: string;
  director: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class MovieService {

  private movies = signal<Movie[]>([
    {
      id: 1,
      title: 'Interstellar',
      director: 'Christopher Nolan',
      description: 'Науково-фантастичний фільм про космічну подорож та пошук нового дому для людства.'
    },
    {
      id: 2,
      title: 'Avatar',
      director: 'James Cameron',
      description: 'Науково-фантастичний фільм про планету Пандора та її мешканців.'
    },
    {
      id: 3,
      title: 'Titanic',
      director: 'James Cameron',
      description: 'Драматичний фільм про кохання двох людей на борту легендарного корабля.'
    }
  ]);

  getItems(): Movie[] {
    return this.movies();
  }

  getItemById(id: number): Movie | undefined {
    return this.movies().find(movie => movie.id === id);
  }

  addItem(movie: Omit<Movie, 'id'>): void {
    const currentMovies = this.movies();

    const newId = currentMovies.length > 0
      ? Math.max(...currentMovies.map(movie => movie.id)) + 1
      : 1;

    const newMovie: Movie = {
      id: newId,
      ...movie
    };

    this.movies.update(movies => [...movies, newMovie]);
  }
}