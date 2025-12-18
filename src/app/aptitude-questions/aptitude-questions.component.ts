import { Component, Input } from '@angular/core';
import { Question } from '../models/question';


@Component({
  selector: 'app-aptitude-questions',
  templateUrl: './aptitude-questions.component.html',
  styleUrls: ['./aptitude-questions.component.css']
})
export class AptitudeQuestionsComponent {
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
