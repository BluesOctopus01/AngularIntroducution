import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Brouillon } from './brouillon';

describe('Brouillon', () => {
  let component: Brouillon;
  let fixture: ComponentFixture<Brouillon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Brouillon],
    }).compileComponents();

    fixture = TestBed.createComponent(Brouillon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
