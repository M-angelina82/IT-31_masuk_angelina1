
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { MovieService } from '../../services/movie';

@Component({
  selector: 'app-add-movie',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-movie.html',
  styleUrl: './add-movie.css'
})
export class AddMovie {

  submitted = false;

  title = '';
  director = '';
  description = '';

  constructor(
    private movieService: MovieService,
    private router: Router
  ) {}

  addItem(form: NgForm): void {
    this.submitted = true;

    if (form.invalid) {
      return;
    }

    this.movieService.addItem({
      title: this.title,
      director: this.director,
      description: this.description
    });

    form.resetForm();
    this.submitted = false;

    this.router.navigate(['/movies']);
  }
}
