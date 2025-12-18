import { Component, Input } from '@angular/core';
import { Question } from '../models/question';


@Component({
  selector: 'app-verbal-questions',
  templateUrl: './verbal-questions.component.html',
  styleUrls: ['./verbal-questions.component.css']
})
export class VerbalQuestionsComponent {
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
