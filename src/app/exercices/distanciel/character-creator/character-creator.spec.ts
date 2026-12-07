import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CharacterCreator } from './character-creator';

describe('CharacterCreator', () => {
  let component: CharacterCreator;
  let fixture: ComponentFixture<CharacterCreator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CharacterCreator],
    }).compileComponents();

    fixture = TestBed.createComponent(CharacterCreator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
