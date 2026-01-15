import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { UserDashComponent } from './components/user-dash/user-dash.component';
import { DshboardComponent } from './components/dshboard/dshboard.component';

const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'user',component:UserDashComponent},
  {path:'admin',component:DshboardComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
