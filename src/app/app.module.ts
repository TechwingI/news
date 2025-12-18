import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';
import { AngularFireDatabaseModule } from '@angular/fire/compat/database';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';


import { environment } from 'src/environments/environment.prod';
import { RegistrationComponent } from './registration/registration.component';
import { ExamComponent } from './exam/exam.component';
import { AptitudeQuestionsComponent } from './aptitude-questions/aptitude-questions.component';
import { VerbalQuestionsComponent } from './verbal-questions/verbal-questions.component';
import { TechnicalQuestionsComponent } from './technical-questions/technical-questions.component';
import { CodingQuestionsComponent } from './coding-questions/coding-questions.component';
import { ResultsComponent } from './results/results.component';
import { TimerComponent } from './timer/timer.component';
import { SnowAnimationComponent } from './snow-animation/snow-animation.component';

@NgModule({
  declarations: [
    AppComponent,
    RegistrationComponent,
    ExamComponent,
    AptitudeQuestionsComponent,
    VerbalQuestionsComponent,
    TechnicalQuestionsComponent,
    CodingQuestionsComponent,
    ResultsComponent,
    TimerComponent,
    SnowAnimationComponent,
   
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    AngularFireModule.initializeApp(environment.firebaseConfig),
    AngularFireAuthModule,
    AngularFireDatabaseModule,
    FormsModule,
    ReactiveFormsModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
