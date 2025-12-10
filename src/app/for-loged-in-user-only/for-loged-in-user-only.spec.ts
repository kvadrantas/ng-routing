import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ForLogedInUserOnly } from './for-loged-in-user-only';

describe('ForLogedInUserOnly', () => {
  let component: ForLogedInUserOnly;
  let fixture: ComponentFixture<ForLogedInUserOnly>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ForLogedInUserOnly]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ForLogedInUserOnly);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
