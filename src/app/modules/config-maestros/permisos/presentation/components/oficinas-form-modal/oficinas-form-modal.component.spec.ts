import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OficinasFormModalComponent } from './oficinas-form-modal.component';

describe('OficinasFormModalComponent', () => {
  let component: OficinasFormModalComponent;
  let fixture: ComponentFixture<OficinasFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OficinasFormModalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(OficinasFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
