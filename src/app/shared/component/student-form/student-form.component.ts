import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from '../../models/student';
import { StudentService } from '../../service/student.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  @ViewChild('StdForm')StdForm!:NgForm;

  editObj!:Istudent
  IsInEditMode:boolean=false;
  constructor(private _studentservive:StudentService,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.onedit()
  }

onStdAdd(){
  if(this.StdForm.valid){
  let newObj:Istudent={
    ...this.StdForm.value,
    stdid:Date.now().toString()
  }
  this.StdForm.reset();
  this._studentservive.CreateStd(newObj).subscribe({
    next:data=>{
      this._matsnackbar.OpenSnackbar(data.msg);
    },
    error:err=>{
      this._matsnackbar.OpenSnackbar(err.msg);
    }
  })
}
}

onedit(){
  this._studentservive.EDitObjSub$.subscribe({
    next:data=>{
      this.IsInEditMode=true;
      this.editObj=data;
      this.StdForm.form.patchValue(this.editObj);
    }
  })
}

onUpdate(){
  if(this.StdForm.valid){
  let Updated_obj:Istudent={
    ...this.StdForm.value,
    stdid:this.editObj.stdid
  }
  this.StdForm.reset();
  this.IsInEditMode=false;
  this._studentservive.onUpdate(Updated_obj).subscribe({
    next:data=>{
      this._matsnackbar.OpenSnackbar(data.msg)
    },
    error:err=>{
      this._matsnackbar.OpenSnackbar(err.msg);
    }
  })
}
}
}
