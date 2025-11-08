import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { ProductComponent } from './product/product.component';
import { FirstComponent } from './fruits/fruits.component';
import { Products1Component } from './product1/product1.component';
import { Component3Component } from './employee/employee.component';
import { Component4Component } from './carinfo/carinfo.component';
import { Component5Component } from './cityinfo/city.component';
import { Component6Component } from './book/book.component';
import { Component7Component } from './movie/movie.component';
import { Component8Component } from './teacher/teacher.component';
import { Component9Component } from './course/course.component';
import { Component10Component } from './sports/sports.component';

@NgModule({
  declarations: [
    AppComponent,
    ProductComponent,
    FirstComponent,
    Products1Component,
    Component3Component,
    Component4Component,
    Component5Component,
    Component6Component,
    Component7Component,
    Component8Component,
    Component9Component,
    Component10Component
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
