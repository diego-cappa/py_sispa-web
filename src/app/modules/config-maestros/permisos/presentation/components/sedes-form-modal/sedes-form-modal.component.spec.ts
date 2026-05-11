import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SedesFormModalComponent } from './sedes-form-modal.component';

describe('SedesFormModalComponent', () => {
  let component: SedesFormModalComponent;
  let fixture: ComponentFixture<SedesFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SedesFormModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(SedesFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
