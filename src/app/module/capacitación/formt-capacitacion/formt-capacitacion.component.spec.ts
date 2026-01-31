import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormtCapacitacionComponent } from './formt-capacitacion.component';

describe('FormtCapacitacionComponent', () => {
  let component: FormtCapacitacionComponent;
  let fixture: ComponentFixture<FormtCapacitacionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormtCapacitacionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormtCapacitacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
