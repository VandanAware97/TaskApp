import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-course-list',
  imports: [FormsModule,CommonModule],
  templateUrl: './course-list.html',
  styleUrl: './course-list.css',
})
export class CourseList {
courseid:number=1
coursename!:string
courselist:Course[]=[];

SaveData(){
this.courselist.push({courseid:this.courseid,coursename:this.coursename})
this.courseid++;
}

changeColor(courseid:any){
  for(let i=0;i<this.courselist.length;i++){
    if(this.courselist[i].courseid==courseid){
      this.courselist[i].bgcolor='pink';
    }
  }
}
}

class Course{
  courseid?:number
  coursename?:string
 bgcolor?:string


}