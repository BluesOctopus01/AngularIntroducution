import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Ex1ServiceInjection } from './ex1-service-injection';

describe('Ex1ServiceInjection', () => {
  let component: Ex1ServiceInjection;
  let fixture: ComponentFixture<Ex1ServiceInjection>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ex1ServiceInjection],
    }).compileComponents();

    fixture = TestBed.createComponent(Ex1ServiceInjection);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
