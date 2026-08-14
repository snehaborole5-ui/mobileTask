import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { MobileListComponent } from './mobile-list/mobile-list.component';
import { MobileCardComponent } from './mobile-card/mobile-card.component';

@NgModule({
  declarations: [
    AppComponent,
    MobileListComponent,
    MobileCardComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
