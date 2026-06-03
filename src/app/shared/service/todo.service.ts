import { Injectable } from '@angular/core';
import { IResTodo, Itodo } from '../models/todo';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TodoService {

  EditObjSub$:Subject<Itodo>=new Subject()
 TodoArr:Array<Itodo>=[
    {
        todoItem:"js",
        todoId:"123"
    },
    {
        todoItem:"Angular",
        todoId:"124"
    },
    {
        todoItem:"Ts",
        todoId:"125"
    }
];
  constructor() { }

  fetchAlltodo():Observable<Itodo[]>{
    return of(this.TodoArr)
  }


  createTodo(todo:Itodo):Observable<IResTodo>{
  this.TodoArr.push(todo);
  let res={
    msg:'the todoItem is Added Succesfully',
    data:todo
  }
  return of(res);
  }

  onRemove(id:string):Observable<IResTodo>{
    let getindex=this.TodoArr.findIndex(t=>t.todoId===id);
   let removeIte= this.TodoArr.splice(getindex,1);
    let res={
      msg:'the todoItem is Removed Succesfully',
      data:removeIte[0]
    }
    return of(res)
  }

  onupdate(todo:Itodo):Observable<IResTodo>{
    let getindex=this.TodoArr.findIndex(t=>t.todoId===todo.todoId);
    this.TodoArr[getindex]=todo;
    let res={
      msg:'the todoItem is Updated Succesfully',
      data:todo
    }
    return of(res)
  }
}
