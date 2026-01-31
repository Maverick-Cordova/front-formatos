import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FromtConfiguracionComponent } from './fromt-configuracion.component';

describe('FromtConfiguracionComponent', () => {
  let component: FromtConfiguracionComponent;
  let fixture: ComponentFixture<FromtConfiguracionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FromtConfiguracionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FromtConfiguracionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
