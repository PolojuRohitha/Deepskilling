import { Injectable } from '@angular/core';
import { Course } from '../models/course.model';

@Injectable({
  providedIn:'root'
})
export class CourseService {

  private courses:Course[]=[
    {
      id:1,
      name:'Java',
      code:'JAVA101',
      credits:4,
      gradeStatus:'passed'
    },
    {
      id:2,
      name:'Python',
      code:'PY101',
      credits:3,
      gradeStatus:'pending'
    },
    {
      id:3,
      name:'Angular',
      code:'ANG101',
      credits:4,
      gradeStatus:'passed'
    }
  ];

  getCourses(){
    return this.courses;
  }

  getCourseById(id:number){
    return this.courses.find(
      c=>c.id===id
    );
  }
}