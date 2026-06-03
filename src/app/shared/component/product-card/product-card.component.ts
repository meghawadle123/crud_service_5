import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../service/product.service';
import { Iproduct } from '../../models/product';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {

  constructor(private _productService:ProductService,
    private _matdialog:MatDialog,
    private _matsncakbar:SnackbarService
  ) { }
prodArr:Array<Iproduct>=[]
  ngOnInit(): void {
    this.fetchAllprod();

  }

  fetchAllprod(){
    this._productService.fetchAllProduct().subscribe({
      next:data=>{
        this.prodArr=data;
      }
    })
  }

  Onremove(id:string){
    let config=new MatDialogConfig();
    config.width='450px';
    config.disableClose=true;
    config.data='Are You Sure ?You Want to remove it!!!'
   let confirm=this._matdialog.open(GetconfirmComponent,config);
   confirm.afterClosed().subscribe({
    next:data=>{
      if(data){
        this._productService.onRemove(data).subscribe({
          next:data=>{
            this._matsncakbar.OpenSnackbar(data.msg)
          }
        })
      }
    }
   })
  }

  OnEdit(product:Iproduct){
    this._productService.EditSubObj$.next(product);
  }
}
