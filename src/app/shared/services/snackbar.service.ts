import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";

@Injectable({
    providedIn : "root"
})

export class SanckBarService{

    constructor(
        private _snackbar : MatSnackBar
    ){}

    openSnackBar(msg: string){
        this._snackbar.open(msg,'Close',{
            horizontalPosition : 'left',
            verticalPosition : 'top',
            duration: 3000
        })
    }

}