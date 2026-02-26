
const fs = require('fs');
const dotenv = require('dotenv');
dotenv.config();

const authFile = 'playwright/.auth/user.json';
exports.authFile = authFile;

async function performAuthentication(page) {
    // Check if the file exists and is recent (e.g., less than 24 hours old)
    if (fs.existsSync(authFile)) {
        console.log('Using existing auth session...');
        return authFile;
    }

    console.log('No session found. Logging in...');
    // 1. Navigate to your app
    await page.goto("https://qa.torrid.oci.s5stratos.com/");

    // 2. Initial Login Screen
    await page.getByRole('textbox', { name: 'Email' }).fill("dinesh.arumugam@s5stratos.com");
    await page.getByRole('button', { name: 'Next' }).click();

    // 3. Google/Auth.io Screen
    // Note: If these labels are different in your actual UI, adjust them here
    await page.getByLabel('Enter your email').fill('dinesh.arumugam');
    await page.getByRole('button', { name: 'Next' }).click();
    
    // Using your secret (Replace '<secret' with your actual password variable)
    await page.getByLabel('Enter your password').fill(process.env.PASSWORD);
    await page.getByRole('button', { name: 'Next' }).click();

    // 4. CRITICAL: Wait for the app to actually load
    // We wait for the 'bottom-up' element because it proves the login was successful
    await page.locator("a[data-id='bottom-up'] label").waitFor({ state: 'visible', timeout: 30000 });

    // 5. Save the session
    await page.context().storageState({ path: authFile });
    
    console.log("Auth session saved successfully to:", authFile);
    return authFile;
}
exports.performAuthentication = performAuthentication;