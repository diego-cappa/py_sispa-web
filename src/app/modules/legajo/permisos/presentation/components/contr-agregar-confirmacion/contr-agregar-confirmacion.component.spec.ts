import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContrAgregarConfirmacionComponent } from './contr-agregar-confirmacion.component';

describe('ContrAgregarConfirmacionComponent', () => {
  let component: ContrAgregarConfirmacionComponent;
  let fixture: ComponentFixture<ContrAgregarConfirmacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContrAgregarConfirmacionComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ContrAgregarConfirmacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
