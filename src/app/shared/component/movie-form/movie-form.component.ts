import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Imovie } from '../../models/movies';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-form',
  templateUrl: './movie-form.component.html',
  styleUrls: ['./movie-form.component.scss']
})
export class MovieFormComponent implements OnInit {
  @ViewChild('movieForm') movieForm !: NgForm
  @Output() emitNewMovie: EventEmitter<Imovie> = new EventEmitter<Imovie>()
  @Output() emitUpdateMovie: EventEmitter<Imovie> = new EventEmitter<Imovie>()
  editId !: string
  isInEditMode: boolean = false
  constructor(
    private _movieService: MovieService
  ) { }

  ngOnInit(): void {
    this.patchValue()
  }

  onMovieAdd() {
    if (this.movieForm.valid) {
      let movieObj = this.movieForm.value
      this.movieForm.reset()

      this._movieService.onNewAdd(movieObj)
        .subscribe({
          next: data => {
            console.log(data);
            this.emitNewMovie.emit({ ...movieObj, id: data.name })
          }
        })
    }
  }

  patchValue() {
    this._movieService.editMovieObs$
      .subscribe({
        next: data => {
          this.movieForm.form.patchValue(data)
          this.isInEditMode = true
          this.editId = data.id
        }
      })
  }

  onUpdate() {
    if (this.movieForm.valid) {
      let UPDATED_MOVIE = { ...this.movieForm.value, id: this.editId }

      this._movieService.onMovieUpdate(UPDATED_MOVIE)
        .subscribe({
          next: data => {
            this.emitUpdateMovie.emit(UPDATED_MOVIE)
            this.movieForm.reset()
            this.isInEditMode = false
          }
        })
    }
  }

}
