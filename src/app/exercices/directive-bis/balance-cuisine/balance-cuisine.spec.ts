import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BalanceCuisine } from './balance-cuisine';

describe('BalanceCuisine', () => {
  let component: BalanceCuisine;
  let fixture: ComponentFixture<BalanceCuisine>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BalanceCuisine],
    }).compileComponents();

    fixture = TestBed.createComponent(BalanceCuisine);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
