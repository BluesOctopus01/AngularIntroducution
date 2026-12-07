import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RoutageAngular } from './routage-angular';

describe('RoutageAngular', () => {
  let component: RoutageAngular;
  let fixture: ComponentFixture<RoutageAngular>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RoutageAngular],
    }).compileComponents();

    fixture = TestBed.createComponent(RoutageAngular);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
