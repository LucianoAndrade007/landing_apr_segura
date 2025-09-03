import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AguaPotableLandingComponent } from './components/pages/agua-potable-landing/agua-potable-landing.component';

const routes: Routes = [
  { path: '', component: AguaPotableLandingComponent }, // ruta inicial
  // otras rutas...
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
