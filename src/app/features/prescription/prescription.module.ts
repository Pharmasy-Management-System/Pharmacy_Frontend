import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PrescriptionRoutingModule } from './prescription-routing.module';
import { UploadPrescriptionComponent } from './upload-prescription/upload-prescription.component';


@NgModule({
  declarations: [
    UploadPrescriptionComponent
  ],
  imports: [
    CommonModule,
    PrescriptionRoutingModule
  ]
})
export class PrescriptionModule { }
