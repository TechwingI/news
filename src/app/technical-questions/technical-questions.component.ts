import { Component, Input } from '@angular/core';
import { Question } from '../models/question';


@Component({
  selector: 'app-technical-questions',
  templateUrl: './technical-questions.component.html',
  styleUrls: ['./technical-questions.component.css']
})
export class TechnicalQuestionsComponent {
  @Input() questions: Question[] = [];
  currentQuestionIndex: number = 0;

  nextQuestion() {
    if (this.currentQuestionIndex < this.questions.length - 1) {
      this.currentQuestionIndex++;
    }
  }

  prevQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }
}
