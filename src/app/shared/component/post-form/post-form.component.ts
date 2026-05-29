import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { IPost } from '../../model/post';
import { UuidService } from '../../services/uuid.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit ,OnChanges {
isInEditMode : boolean = false
@ViewChild('PostForm') PostForm !: NgForm
@Output() emitnewpost : EventEmitter<IPost> = new EventEmitter<IPost>()
@Input() geteditposts !: IPost
@Output() getupdatedobj : EventEmitter<IPost> = new EventEmitter<IPost>()
  constructor(private uuid : UuidService) { }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['geteditposts'].currentValue){
      this.PostForm.form.patchValue(this.geteditposts)
      this.isInEditMode = true
    }
  }

  ngOnInit(): void {
  }

  onpostsubmit(){
    if(this.PostForm.valid){
      let postobj : IPost = {
        ...this.PostForm.value, id :this.uuid.uuid() 
      }
      this.PostForm.reset()
      this.emitnewpost.emit(postobj)
    }
  }

  onUpdate(){
    if(this.PostForm.valid){
      let updatedobj : IPost = {
        ...this.PostForm.value, id: this.geteditposts.id
      }
      this.PostForm.reset()
      this.isInEditMode = false
      this.getupdatedobj.emit(updatedobj)
    }
  }

}
