import { NgModule } from "@angular/core";
import { MatButtonModule } from '@angular/material/button'
import { MatIconModule} from '@angular/material/icon'
import { MatDialogModule} from '@angular/material/dialog'
import { MatSnackBarModule} from '@angular/material/snack-bar'
import { MatCardModule } from '@angular/material/card'
import { FormsModule } from '@angular/forms'
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner'


let matArr = [MatButtonModule, MatIconModule, MatDialogModule, MatSnackBarModule, MatCardModule,FormsModule, MatProgressSpinnerModule]


@NgModule({
    imports: [...matArr],
    exports: [...matArr]
})
export class MaterialModules{

}