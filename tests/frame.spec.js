import test, { expect } from "@playwright/test";
import { FramePage } from "../pages/frames";

test ('Get Frame Text', async ({page}) => {

    const getFrameTxt = new FramePage(page);

    await getFrameTxt.open();
    const verifyText = await getFrameTxt.getFrame();
    await expect(verifyText).toBeVisible();
    await expect(verifyText).toContainText('This is a sample page');

    //console.log(verifyText);

});

// npx playwright test tests/frame.spec.js --headed --debug
