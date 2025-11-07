import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ProductComponent } from './product/product.component';
import { FirstComponent } from './fruits/fruits.component';
import { Products1Component } from './product1/product1.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    FirstComponent,
    Products1Component
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
