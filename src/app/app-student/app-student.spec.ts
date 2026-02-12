import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppStudent } from './app-student';

describe('AppStudent', () => {
  let component: AppStudent;
  let fixture: ComponentFixture<AppStudent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppStudent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppStudent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
