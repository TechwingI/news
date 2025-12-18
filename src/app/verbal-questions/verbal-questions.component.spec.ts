import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VerbalQuestionsComponent } from './verbal-questions.component';

describe('VerbalQuestionsComponent', () => {
  let component: VerbalQuestionsComponent;
  let fixture: ComponentFixture<VerbalQuestionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [VerbalQuestionsComponent]
    });
    fixture = TestBed.createComponent(VerbalQuestionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
