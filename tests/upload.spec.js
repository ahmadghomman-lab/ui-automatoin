import test from "@playwright/test";
import { FileUpload } from "../pages/fileupload";

test('For file upload', async ({page}) => {

    const uploadfile = new FileUpload(page);

    await uploadfile.open();
    await uploadfile.uploadFile('tests/simple.txt');

    const download = await uploadfile.downloadFile();
    await download.saveAs('data/sample.jpeg');

});


// npx playwright test tests/upload.spec.js --headed --debug