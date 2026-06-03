import { Component, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../../models/todo';
import { NgForm } from '@angular/forms';
import { TodoService } from '../../service/todo.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
IsinEditMode:boolean=false;
@ViewChild('todoForm')todoForm!:NgForm;

editObj!:Itodo
  constructor(private _todoService:TodoService,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.Edittodo();
  }

  onAddtodo(){
    let newobj:Itodo={
      ...this.todoForm.value,
      todoId:Date.now().toString()
    }
    this.todoForm.reset();
  this._todoService.createTodo(newobj).subscribe({
    next:data=>{
      this._matsnackbar.OpenSnackbar(data.msg);
    },
    error:err=>{
      this._matsnackbar.OpenSnackbar(err.msg);
    }
  })
  
  }

  Edittodo(){
    this._todoService.EditObjSub$.subscribe({
      next:data=>{
        this.IsinEditMode=true;
        this.editObj=data;
        this.todoForm.form.patchValue(this.editObj)
      }
    })
  }

  onUpdate(){
    if(this.todoForm.valid){
    let Updated_obj:Itodo={
      ...this.todoForm.value,
      todoId:this.editObj.todoId
    }
    this.todoForm.reset();
    this.IsinEditMode=false;
    this._todoService.onupdate(Updated_obj).subscribe({
      next:data=>{
        this._matsnackbar.OpenSnackbar(data.msg);
      },
      error:err=>{
        this._matsnackbar.OpenSnackbar(err.msg);
      }
    })
  }
  }
}
