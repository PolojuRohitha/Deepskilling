import { Component } from '@angular/core';
import { CourseCard } from '../../components/course-card/course-card';

@Component({
  selector: 'app-course-list',
  imports: [CourseCard],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css'
})
export class CourseList {

  courses = [
    {
      name: 'Angular Basics',
      instructor: 'John'
    },
    {
      name: 'Java Programming',
      instructor: 'David'
    },
    {
      name: 'Python Essentials',
      instructor: 'Sarah'
    }
  ];

}