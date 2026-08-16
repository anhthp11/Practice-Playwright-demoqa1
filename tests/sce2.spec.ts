import { expect, test } from '@playwright/test';
import { userData } from '../test_data/user-data';
import { ProfilePage } from '../page_object/profile-page';
import { LoginPage } from '../page_object/login-page';
import { genToken } from '../helper/auth-helper';
import { addABook } from '../helper/book-helper';
import { bookData } from '../test_data/book-data';
import * as url from '../constant/url';
import { shortWaitingTime} from '../constant/base';

//add a book
test.beforeAll(async ({request}) => {
    //get token
    const token = await genToken(request, url.baseUrl + url.genTokenEndpoint, userData.username, userData.password);
    
    // add a book
    const addABookAPI = await addABook(request, url.baseUrl + url.addABookEndpoint, token, userData.userId, bookData[0].isbn);
    expect(((addABookAPI.status === 400) && addABookAPI.json.message.includes('ISBN already present')) || addABookAPI.status === 201).toBeTruthy();
});

test('delete a book by title', async ({page}) => {
    const loginPage = new LoginPage(page);
    const profilePage = new ProfilePage(page);

    // Login
    await loginPage.goto();
    await loginPage.login(userData.username, userData.password);
    await expect(page.getByText(userData.username)).toBeVisible();

    // Go to Profile page
    await profilePage.goto();

    // Verify if the book is added or not
    await page.waitForTimeout(shortWaitingTime); // Wait for the book to be displayed as sometime the website is slow
    const titles = await profilePage.getBookTitles();
    await expect(titles).toContain(bookData[0].name);
    
    // Delete the book with its title(name)
    await profilePage.deleteBookByTitle(bookData[0].name);

    // Verify if the book is deleted or not
    const updatedTitles = await profilePage.getBookTitles();
    await expect(updatedTitles).not.toContain(bookData[0].name);
});