import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Pupitre } from './pupitre';

describe('Pupitre', () => {
  let component: Pupitre;
  let fixture: ComponentFixture<Pupitre>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pupitre],
    }).compileComponents();

    fixture = TestBed.createComponent(Pupitre);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
