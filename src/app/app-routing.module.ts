import { NgModule } from '@angular/core';
import { Route, RouterModule, Routes } from '@angular/router';
import { FileFolderComponent } from './components/file-folder/file-folder.component';
import { DynamicFormComponent } from './components/dynamic-form/dynamic-form.component';
import { MultistepFormComponent } from './components/multistep-form/multistep-form.component';
const routes: Routes = [
  { path: '', component: FileFolderComponent },
  { path: 'dynamicform', component: DynamicFormComponent },
  { path: 'multistep', component: MultistepFormComponent },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
