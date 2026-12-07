import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToucheMorseParent } from './touche-morse-parent';

describe('ToucheMorseParent', () => {
  let component: ToucheMorseParent;
  let fixture: ComponentFixture<ToucheMorseParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToucheMorseParent],
    }).compileComponents();

    fixture = TestBed.createComponent(ToucheMorseParent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
