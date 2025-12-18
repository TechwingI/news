import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/compat/database';
import { ExamResult } from '../models/exam-result';

@Injectable({
  providedIn: 'root'
})
export class RealtimeDbService {
  constructor(private db: AngularFireDatabase) {}

  saveExamResult(result: ExamResult) {
    return this.db.list('examResults').push(result);
  }
}
