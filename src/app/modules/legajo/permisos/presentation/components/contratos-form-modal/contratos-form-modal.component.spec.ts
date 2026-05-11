import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContratosFormModalComponent } from './contratos-form-modal.component';

describe('ContratosFormModalComponent', () => {
  let component: ContratosFormModalComponent;
  let fixture: ComponentFixture<ContratosFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContratosFormModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContratosFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
