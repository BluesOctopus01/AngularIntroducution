import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BrouillonParent } from './brouillon-parent';

describe('BrouillonParent', () => {
  let component: BrouillonParent;
  let fixture: ComponentFixture<BrouillonParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BrouillonParent],
    }).compileComponents();

    fixture = TestBed.createComponent(BrouillonParent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
