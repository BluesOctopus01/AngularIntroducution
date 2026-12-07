import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotMystereEnfant } from './mot-mystere-enfant';

describe('MotMystereEnfant', () => {
  let component: MotMystereEnfant;
  let fixture: ComponentFixture<MotMystereEnfant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotMystereEnfant],
    }).compileComponents();

    fixture = TestBed.createComponent(MotMystereEnfant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
