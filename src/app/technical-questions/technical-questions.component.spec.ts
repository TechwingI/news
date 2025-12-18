import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TechnicalQuestionsComponent } from './technical-questions.component';

describe('TechnicalQuestionsComponent', () => {
  let component: TechnicalQuestionsComponent;
  let fixture: ComponentFixture<TechnicalQuestionsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TechnicalQuestionsComponent]
    });
    fixture = TestBed.createComponent(TechnicalQuestionsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
