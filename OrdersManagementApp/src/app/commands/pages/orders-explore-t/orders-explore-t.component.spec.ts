import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersExploreTComponent } from './orders-explore-t.component';

describe('OrdersExploreTComponent', () => {
  let component: OrdersExploreTComponent;
  let fixture: ComponentFixture<OrdersExploreTComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersExploreTComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrdersExploreTComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
