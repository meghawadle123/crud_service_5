import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Iproduct } from '../../models/product';
import { ProductService } from '../../service/product.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.scss']
})
export class ProductFormComponent implements OnInit {
IsInEditMode:boolean=false;

EditObj!:Iproduct;
@ViewChild('prodForm')prodForm!:NgForm
  constructor(private productService:ProductService,
    private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
   this.onEdit();
  }

  onProdAdd(){
    if(this.prodForm.valid){
    let newObj:Iproduct={
      ...this.prodForm.value,
      productId:Date.now().toString()
    }
    this.prodForm.reset();
    this.productService.createProduct(newObj).subscribe({
      next:data=>{
        this._snackbar.OpenSnackbar(data.msg);
      },
      error:err=>{
        this._snackbar.OpenSnackbar(err.msg)
      }
    
    })
  }
  }

  onEdit(){
    this.productService.EditSubObj$.subscribe({
      next:data=>{
        this.IsInEditMode=true;
        this.EditObj=data;
        this.prodForm.form.patchValue(this.EditObj);
      }
    })
  }

  onUpdate(){
    if(this.prodForm.valid){
    let updated_obj:Iproduct={
      ...this.prodForm.value,
      productId:this.EditObj.productId
    }
    this.prodForm.reset();
    this.IsInEditMode=false;
    this.productService.update(updated_obj).subscribe({
      next:data=>{
        this._snackbar.OpenSnackbar(data.msg);
      },
      error:err=>{
        this._snackbar.OpenSnackbar(err.msg);
      }
    })
  }
  }
}
