import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PersAgregarConfirmacionComponent } from './pers-agregar-confirmacion.component';

describe('PersAgregarConfirmacionComponent', () => {
  let component: PersAgregarConfirmacionComponent;
  let fixture: ComponentFixture<PersAgregarConfirmacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PersAgregarConfirmacionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PersAgregarConfirmacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
