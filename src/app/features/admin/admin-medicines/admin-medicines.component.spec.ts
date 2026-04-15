import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminMedicinesComponent } from './admin-medicines.component';

describe('AdminMedicinesComponent', () => {
  let component: AdminMedicinesComponent;
  let fixture: ComponentFixture<AdminMedicinesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AdminMedicinesComponent]
    });
    fixture = TestBed.createComponent(AdminMedicinesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
