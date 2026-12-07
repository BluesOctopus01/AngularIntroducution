import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanMetro } from './plan-metro';

describe('PlanMetro', () => {
  let component: PlanMetro;
  let fixture: ComponentFixture<PlanMetro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanMetro],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanMetro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
