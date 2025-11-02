import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersListBComponent } from './orders-list-b.component';

describe('OrdersListBComponent', () => {
  let component: OrdersListBComponent;
  let fixture: ComponentFixture<OrdersListBComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersListBComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrdersListBComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
