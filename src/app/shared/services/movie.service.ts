import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';
import { Imovie } from '../models/movies';
import { map, Observable, Subject } from 'rxjs';
import { identifierName } from '@angular/compiler';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  BASE_URL : string = environment.BASE_URL
  MOVIE_URL : string = `${this.BASE_URL}/movies.json`
  

  constructor(
    private _http : HttpClient
  ) { }

  private removeMovieSub$ : Subject<string> = new Subject<string>()
  removeMovieObs$ : Observable<string> = this.removeMovieSub$.asObservable()

  private editMovieSub$ : Subject<Imovie> = new Subject<Imovie>()
  editMovieObs$ : Observable<Imovie> = this.editMovieSub$.asObservable()

  setRemoveMovie(id : string){
    this.removeMovieSub$.next(id)
  }

   setEditMovie(movie : Imovie){
    this.editMovieSub$.next(movie)
  }

  fetchAllMovies() : Observable<any>{
   return this._http.get<any>(this.MOVIE_URL)
                                                  .pipe(
                                                    map(obj =>{
                                                      let movieArr = []
                                                      for(const key in obj){
                                                        movieArr.push({...obj[key], id :key})
                                                      }
                                                      return movieArr
                                                    })
                                                  )
  }

  onNewAdd(movie : any) : Observable<any>{
   return this._http.post<any>(this.MOVIE_URL, movie)
  }

  onMovieDelete(id : string) : Observable<any>{
    let REMOVE_URL = `${this.BASE_URL}/movies/${id}.json`
    return this._http.delete<any>(REMOVE_URL)
  }

  onMovieUpdate(movie : Imovie) : Observable<Imovie>{
    let UPDATE_URL = `${this.BASE_URL}/movies/${movie.id}.json`
    return this._http.patch<Imovie>(UPDATE_URL, movie)
  }


}
