import { BasePage } from "./base";

export class PracForm extends BasePage {

    constructor(page) {
        super(page);
        this.stateDropDown = '#state';
        this.ncrOption = 'text=NCR';
        this.hobbyCheck = '[for="hobbies-checkbox-1"]';
        this.femRadio = '[for="gender-radio-2"]';

    }

    async goto() {
        await this.page.goto('https://demoqa.com/automation-practice-form');
    }

    async selectDropDown () {
    
        await this.click(this.stateDropDown);
        await this.click(this.ncrOption);
    }

    async checkHobby () {
       await this.click(this.hobbyCheck);
    }

    async radioCheck () {
       await this.click(this.femRadio);
    }
}