import { BasePage } from "./base";

export class FramePage extends BasePage {

    constructor(page) {
        super(page);
        this.frame = '#frame2';

    }

    async open() {

      await  this.goto('https://demoqa.com/frames');
    }

    async getFrame () {
    
        return this.page.frameLocator(this.frame).locator('#sampleHeading');
    }
}