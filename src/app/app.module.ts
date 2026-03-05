import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MovieDashboardComponent } from './shared/component/movie-dashboard/movie-dashboard.component';
import { MovieFormComponent } from './shared/component/movie-form/movie-form.component';
import { MovieCardComponent } from './shared/component/movie-card/movie-card.component';
import { GetconfirmComponent } from './shared/component/getconfirm/getconfirm.component';
import { MaterialModules } from './shared/modules/material.module'; 
import { HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http'
import { SpinnerInterceptor } from './shared/interceptor/spinner.interceptor';

@NgModule({
  declarations: [
    AppComponent,
    MovieDashboardComponent,
    MovieFormComponent,
    MovieCardComponent,
    GetconfirmComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MaterialModules,
    HttpClientModule
  ],
  providers: [
    {
      provide : HTTP_INTERCEPTORS,
      useClass : SpinnerInterceptor,
      multi : true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
