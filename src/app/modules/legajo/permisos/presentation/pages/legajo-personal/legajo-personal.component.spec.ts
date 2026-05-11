import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LegajoPersonalComponent } from './legajo-personal.component';

describe('LegajoPersonalComponent', () => {
  let component: LegajoPersonalComponent;
  let fixture: ComponentFixture<LegajoPersonalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LegajoPersonalComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(LegajoPersonalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
