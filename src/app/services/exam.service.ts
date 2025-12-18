import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { Question } from '../models/question';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ExamService {
  constructor(private db: AngularFireDatabase) {}

  getQuestions(type: 'aptitude' | 'verbal' | 'technical' | 'coding'): Observable<Question[]> {
    return this.db.list(`questions/${type}`).valueChanges() as Observable<Question[]>;
  }
}
