import { Component, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie.service';
import { Imovie } from '../../models/movies';
import { SanckBarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
  movieArr !: Imovie[]

  constructor(
    private _movieService: MovieService,
    private _snackbar : SanckBarService
  ) { }

  ngOnInit(): void {
    this.fetchAllMovies()
    this.onRemove()

  }

  trackById(index : number, movie : Imovie){
    return movie.id
  }

  fetchAllMovies(){
    this._movieService.fetchAllMovies()
      .subscribe({
        next: data=>{
          this.movieArr = data
        }
      })
  }

  newMOvie(movie : Imovie){
    this.movieArr.unshift(movie)
    this._snackbar.openSnackBar(`The New Movie With Id ${movie.id} is Created Successfully.`)
  }

  onRemove(){
    this._movieService.removeMovieObs$
    .subscribe({
      next: data=>{
        let getIndex = this.movieArr.findIndex(m => m.id == data)
        this.movieArr.splice(getIndex,1)
        this._snackbar.openSnackBar(`The Movie With Id ${data} is Removed Successfully.`)

      }
    })
  }

  onUpdate(movie : Imovie){
    let getIndex = this.movieArr.findIndex(m => m.id == movie.id)
    this.movieArr[getIndex] = movie
    this._snackbar.openSnackBar(`The Movie With Id ${movie.id} is Updated Successfully.`)

  }

}
