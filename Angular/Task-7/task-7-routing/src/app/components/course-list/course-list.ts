import { Component } from '@angular/core';
import { CourseService } from '../../services/course.service';
import { Router } from '@angular/router';

@Component({
  selector:'app-course-list',
  imports:[],
  templateUrl:'./course-list.html',
  styleUrl:'./course-list.css'
})
export class CourseList {

  courses=[];

  constructor(
    private courseService:CourseService,
    private router:Router
  ){
    this.courses=this.courseService.getCourses();
  }

  viewCourse(id:number){
    this.router.navigate(
      ['courses',id]
    );
  }
}