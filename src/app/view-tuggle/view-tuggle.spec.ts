import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ViewTuggle } from './view-tuggle';

describe('ViewTuggle', () => {
  let component: ViewTuggle;
  let fixture: ComponentFixture<ViewTuggle>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ViewTuggle],
    }).compileComponents();

    fixture = TestBed.createComponent(ViewTuggle);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
