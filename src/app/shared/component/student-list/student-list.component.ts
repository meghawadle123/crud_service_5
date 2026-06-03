import { Component, OnInit } from '@angular/core';
import { StudentService } from '../../service/student.service';
import { Istudent } from '../../models/student';
import { Itodo } from '../../models/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.scss']
})
export class StudentListComponent implements OnInit {
stdArr:Array<Istudent>=[]
  constructor(private _studentservice:StudentService,
    private _matdialog:MatDialog,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAllstd()
  }


  trackbyFun(index:number,student:Istudent){
    return student.stdid;
  }

  fetchAllstd(){
    this._studentservice.fetchAllstd().subscribe({
      next:data=>{
        this.stdArr=data;
      }
    })
  }

  onRemove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='Are You sure? You want to remove it !!!';

    let confirm=this._matdialog.open(GetconfirmComponent,config);
    confirm.afterClosed().subscribe({
        next:data=>{
          if(data){
            this._studentservice.onRemove(data).subscribe({
              next:data=>{
              this._matsnackbar.OpenSnackbar(data.msg);
              },
              error:err=>{
                this._matsnackbar.OpenSnackbar(err.msg);
              }
            })
          }
        }
    })
     
  }

  onEdit(student:Istudent){
    this._studentservice.EDitObjSub$.next(student);
  }
}
