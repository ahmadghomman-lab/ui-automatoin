import test, { expect } from "@playwright/test";
import { AlertPage } from "../pages/alert";

test ('alert box test', async ({page}) => {

    const alertpage = new AlertPage (page);
    await alertpage.goto();
    await alertpage.alertClick();

    page.once("dialog", async dialog => {

        expect(dialog.message().toContain('You clicked a button'));
        await dialog.accept();
});


});

// npx playwright test tests/alert.spec.js --headed --debug