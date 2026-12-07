import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ToucheMorse } from './touche-morse';

describe('ToucheMorse', () => {
  let component: ToucheMorse;
  let fixture: ComponentFixture<ToucheMorse>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToucheMorse],
    }).compileComponents();

    fixture = TestBed.createComponent(ToucheMorse);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
