import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExploreCmdComponent } from './explore-cmd.component';

describe('ExploreCmdComponent', () => {
  let component: ExploreCmdComponent;
  let fixture: ComponentFixture<ExploreCmdComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExploreCmdComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExploreCmdComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
