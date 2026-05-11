import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarConfirmacionComponent } from './agregar-confirmacion.component';

describe('AgregarConfirmacionComponent', () => {
  let component: AgregarConfirmacionComponent;
  let fixture: ComponentFixture<AgregarConfirmacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarConfirmacionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AgregarConfirmacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
