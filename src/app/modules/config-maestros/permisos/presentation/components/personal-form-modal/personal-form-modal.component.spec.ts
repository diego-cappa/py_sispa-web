import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersonalFormModalComponent } from './personal-form-modal.component';

describe('PersonalFormModalComponent', () => {
  let component: PersonalFormModalComponent;
  let fixture: ComponentFixture<PersonalFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersonalFormModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PersonalFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
