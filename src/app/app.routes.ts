import { Routes } from '@angular/router';
import { ComponentePunto1 } from './components/punto1/componentePunto1';
import { ComponentePunto2 } from './components/punto2/componentePunto2';
import { Punto3 } from './components/punto3/punto3';
import { TablaComponent } from './components/tabla/tabla';
import { InscripcionFormComponent } from './components/inscripcion-form/inscripcion-form';

export const routes: Routes = [
    {path: 'punto1', component: ComponentePunto1},
    {path: 'punto2', component: ComponentePunto2},
    {path: 'punto3', component: Punto3},
    {path: 'parte2', component: TablaComponent},
    {path: 'formulario', component: InscripcionFormComponent}
];
