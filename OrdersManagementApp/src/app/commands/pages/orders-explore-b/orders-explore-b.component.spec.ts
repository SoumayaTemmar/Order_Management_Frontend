import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersExploreBComponent } from './orders-explore-b.component';

describe('OrdersExploreBComponent', () => {
  let component: OrdersExploreBComponent;
  let fixture: ComponentFixture<OrdersExploreBComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersExploreBComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OrdersExploreBComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
