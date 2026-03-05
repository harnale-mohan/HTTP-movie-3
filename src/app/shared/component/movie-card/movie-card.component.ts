import { Component, Input, OnInit } from '@angular/core';
import { Imovie } from '../../models/movies';
import { MovieService } from '../../services/movie.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss']
})
export class MovieCardComponent implements OnInit {
  @Input() movie !: Imovie
  constructor(
    private _movieService: MovieService,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
  }

  onRemove(id: string) {
    let matConfig = new MatDialogConfig()
    matConfig.data = `Are you Sure  You want to Remove that Movie with id ${id}`
    matConfig.disableClose = true
    matConfig.width = '600px'

    let matDialogRef = this._matDialog.open(GetconfirmComponent, matConfig)

    matDialogRef.afterClosed().subscribe(flag => {
      if (flag) {
        this._movieService.onMovieDelete(id)
          .subscribe({
            next: data => {
              this._movieService.setRemoveMovie(id)
            },
            error: err => {
              console.log(err);
            }
          })
      }
    })
  }

  onEdit(movie : Imovie){
    this._movieService.setEditMovie(movie)
  }

}
