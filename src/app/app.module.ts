import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { SerachComponent } from './components/file-explore/file-folder/serach/serach.component';
import { ReactiveFormsModule } from '@angular/forms';
import { FileFolderComponent } from './components/file-explore/file-folder/file-folder.component';
import { FolderCreateComponent } from './components/file-explore/file-folder/folder-create/folder-create.component';

@NgModule({
  declarations: [
    AppComponent,

    SerachComponent,
    FileFolderComponent,
    FolderCreateComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
