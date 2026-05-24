import {test, expect} from "@playwright/test";
test('check console', async () => {
   console.log('HELLO FROM TEST');
});


// npx playwright test tests/test.spec.js --headed --debug
