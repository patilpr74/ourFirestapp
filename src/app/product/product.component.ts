import { Component } from "@angular/core";




@Component({
    selector : `app-product`,
    templateUrl : `./product.component.html`,
    styleUrls : [`./product.component.scss`]
})
export class ProductComponent{
    productName : string ="Samsung M14";
    productId : string = "s-1436";



    userInfo ={
        fname : "Jhon",
        lname : "Doe",
        profile : "Full Stack Developer",
        nativePlace : "pune"
    }
    skills : Array<string> = ["JS", "TS", "Angular", "RXJS","NGRX"]
}

