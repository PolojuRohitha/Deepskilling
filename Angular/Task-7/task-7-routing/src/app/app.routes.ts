import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { CourseList } from './components/course-list/course-list';
import { CourseDetail } from './components/course-detail/course-detail';
import { StudentProfile } from './components/student-profile/student-profile';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [

  {
    path:'',
    component:Home
  },

  {
    path:'courses',
    component:CourseList
  },

  {
    path:'courses/:id',
    component:CourseDetail
  },

  {
    path:'profile',
    component:StudentProfile
  },

  {
    path:'**',
    component:NotFound
  }
];