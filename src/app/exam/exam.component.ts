import { Component, OnInit } from '@angular/core';
import { Question } from '../models/question';
import { ExamService } from '../services/exam.service';


@Component({
  selector: 'app-exam',
  templateUrl: './exam.component.html',
  styleUrls: ['./exam.component.css']
})
export class ExamComponent implements OnInit {
  aptitudeQuestions: Question[] = [];
  verbalQuestions: Question[] = [];
  technicalQuestions: Question[] = [];
  codingQuestions: Question[] = [];
  currentSection: string = 'aptitude';
  username: string = 'User'; // Add this line

  constructor(private examService: ExamService) {}

  ngOnInit() {
    this.loadQuestions('aptitude');
    // Fetch username from localStorage or service
    const user = JSON.parse(localStorage.getItem('examUser') || '{}');
    this.username = user.username || 'User';
  }

  loadQuestions(type: string) {
    this.examService.getQuestions(type as 'aptitude' | 'verbal' | 'technical' | 'coding').subscribe(questions => {
      if (type === 'aptitude') this.aptitudeQuestions = questions;
      if (type === 'verbal') this.verbalQuestions = questions;
      if (type === 'technical') this.technicalQuestions = questions;
      if (type === 'coding') this.codingQuestions = questions;
    });
  }

  switchSection(section: string) {
    this.currentSection = section;
    this.loadQuestions(section);
  }
}
