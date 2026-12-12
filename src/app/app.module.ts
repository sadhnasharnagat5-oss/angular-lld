import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { ParentComponent } from 'src/components/parent/parent.component';
import { ChangeDetectionComponent } from 'src/components/change-detection/change-detection.component';

@NgModule({
  declarations: [AppComponent, ParentComponent, ChangeDetectionComponent],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
