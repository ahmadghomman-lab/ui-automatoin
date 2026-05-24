import { BasePage } from "./base";

export class FileUpload extends BasePage {
    constructor(page) {

        super (page);
        this.uploadfile = "#uploadFile";
        this.downloadfile = "#downloadButton";

        }

        async open () {
          await  this.goto('https://demoqa.com/upload-download');
        }

        async uploadFile (path) {

            await this.page.setInputFiles(this.uploadfile, path);
        }

        async downloadFile () {
            
        const [download] =  await Promise.all([

                this.page.waitForEvent('download'),
                this.click(this.downloadfile),

            ]);

            return download;

        }
}