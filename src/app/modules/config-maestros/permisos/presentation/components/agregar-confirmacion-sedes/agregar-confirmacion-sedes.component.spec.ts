import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarConfirmacionSedesComponent } from './agregar-confirmacion-sedes.component';

describe('AgregarConfirmacionSedesComponent', () => {
  let component: AgregarConfirmacionSedesComponent;
  let fixture: ComponentFixture<AgregarConfirmacionSedesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarConfirmacionSedesComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AgregarConfirmacionSedesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
