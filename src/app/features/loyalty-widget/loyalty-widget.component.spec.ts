import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoyaltyWidgetComponent } from './loyalty-widget.component';

describe('LoyaltyWidgetComponent', () => {
  let component: LoyaltyWidgetComponent;
  let fixture: ComponentFixture<LoyaltyWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LoyaltyWidgetComponent]
    });
    fixture = TestBed.createComponent(LoyaltyWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
