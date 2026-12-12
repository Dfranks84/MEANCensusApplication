import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CensusListComponent } from './components/census-list/census-list.component';
import { CensusFormComponent } from './components/census-form/census-form.component';
const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'census-list' },
  { path: 'census-list', component: CensusListComponent },
  { path: 'add-census', component: CensusFormComponent },
  { path: 'edit-census/:id', component: CensusFormComponent }
];
@NgModule({ imports: [RouterModule.forRoot(routes)], exports: [RouterModule] })
export class AppRoutingModule { }
