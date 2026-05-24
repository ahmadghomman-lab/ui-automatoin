import { PracForm } from "../pages/form";
import {test, expect} from "@playwright/test";


test ('Test for Form input', async ({page} )=> {

    const practform = new PracForm (page);

    await practform.goto();
    await practform.selectDropDown();
    await practform.checkHobby();
    await practform.radioCheck();


    
});

// npx playwright test tests/form.spec.js --headed --debug
