import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../service/todo.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {
todoArr:Array<Itodo>=[];
  constructor(private _todoService:TodoService,
    private _dialog:MatDialog,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAlltodo();
  }
trackbyFun(index:number,todo:Itodo){
  return todo.todoId;
}

  fetchAlltodo(){
    this._todoService.fetchAlltodo().subscribe({
      next:data=>{
        this.todoArr=data;
      }
    })
  }

  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='Are you sure ?You Want to remove it!!!'
   let confirm= this._dialog.open(GetconfirmComponent,config);
   confirm.afterClosed().subscribe({
    next:data=>{
      this._todoService.onRemove(data).subscribe({
        next:data=>{
          this._matsnackbar.OpenSnackbar(data.msg);
        },
        error:err=>{
          this._matsnackbar.OpenSnackbar(err.msg);
        }
      })
    }
   })
  }

  onEdit(todo:Itodo){
  this._todoService.EditObjSub$.next(todo);
  }
}
