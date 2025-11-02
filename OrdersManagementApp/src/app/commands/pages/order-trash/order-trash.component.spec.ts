import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrderTrashComponent } from './order-trash.component';

describe('OrderTrashComponent', () => {
  let component: OrderTrashComponent;
  let fixture: ComponentFixture<OrderTrashComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrderTrashComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrderTrashComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
