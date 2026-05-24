import { BasePage } from "./base";
import {test, expect} from "@playwright/test";

export class AlertPage extends BasePage {
    constructor (page) {
        super(page);
       // const alertpage = new AlertPage(page);
        this.clickme = ('#alertButton');
        this.timeralert = ('#timerAlertButton');

    }
    async goto() {
        await this.page.goto('https://demoqa.com/alerts');
    }
    async alertClick () {
        
       await this.click(this.clickme);

       
    }
}