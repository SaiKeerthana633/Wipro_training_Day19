import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsingFunction } from './using-function';

describe('UsingFunction', () => {
  let component: UsingFunction;
  let fixture: ComponentFixture<UsingFunction>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsingFunction]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsingFunction);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
