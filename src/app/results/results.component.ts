import { Component, OnInit } from '@angular/core';
import { ExamResult } from '../models/exam-result';
import { RealtimeDbService } from '../services/realtime-db.service';


@Component({
  selector: 'app-results',
  templateUrl: './results.component.html',
  styleUrls: ['./results.component.css']
})
export class ResultsComponent implements OnInit {
  result: ExamResult = {
    userId: '',
    aptitudeScore: 0,
    verbalScore: 0,
    technicalScore: 0,
    codingScore: 0,
    overallScore: 0,
    timeTaken: '45 minutes'
  };
  username: string = 'User'; // Add this line

  constructor(private dbService: RealtimeDbService) {}

  ngOnInit() {
    this.calculateResults();
    this.dbService.saveExamResult(this.result);
    // Fetch username from localStorage or service
    const user = JSON.parse(localStorage.getItem('examUser') || '{}');
    this.username = user.username || 'User';
  }

  calculateResults() {
    this.result.aptitudeScore = Math.floor(Math.random() * 20) + 80;
    this.result.verbalScore = Math.floor(Math.random() * 20) + 75;
    this.result.technicalScore = Math.floor(Math.random() * 15) + 85;
    this.result.codingScore = Math.floor(Math.random() * 20) + 80;
    this.result.overallScore = Math.floor(
      (this.result.aptitudeScore + this.result.verbalScore + this.result.technicalScore + this.result.codingScore) / 4
    );
  }

  restartExam() {
    // Logic to restart the exam
  }

  downloadCertificate() {
    // Logic to download the certificate
  }
}
