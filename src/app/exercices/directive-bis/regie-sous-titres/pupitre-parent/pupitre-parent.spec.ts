import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PupitreParent } from './pupitre-parent';

describe('PupitreParent', () => {
  let component: PupitreParent;
  let fixture: ComponentFixture<PupitreParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PupitreParent],
    }).compileComponents();

    fixture = TestBed.createComponent(PupitreParent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
