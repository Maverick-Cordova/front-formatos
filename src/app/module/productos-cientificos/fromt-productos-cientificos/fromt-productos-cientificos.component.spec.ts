import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FromtProductosCientificosComponent } from './fromt-productos-cientificos.component';

describe('FromtProductosCientificosComponent', () => {
  let component: FromtProductosCientificosComponent;
  let fixture: ComponentFixture<FromtProductosCientificosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FromtProductosCientificosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FromtProductosCientificosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
