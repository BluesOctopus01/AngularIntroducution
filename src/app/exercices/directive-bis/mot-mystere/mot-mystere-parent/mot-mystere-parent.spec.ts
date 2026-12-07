import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MotMystereParent } from './mot-mystere-parent';

describe('MotMystereParent', () => {
  let component: MotMystereParent;
  let fixture: ComponentFixture<MotMystereParent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MotMystereParent],
    }).compileComponents();

    fixture = TestBed.createComponent(MotMystereParent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
