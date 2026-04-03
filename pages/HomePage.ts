import { Page, Locator } from "@playwright/test";

export class HomePage {
    private readonly page: Page;
    // Locators
    private readonly linkMyAccount: Locator;
    private readonly linkRegister: Locator;
    private readonly linkLogin: Locator;
    private readonly textSearch: Locator;
    private readonly buttonSearch: Locator;

    // Constructor
    constructor(page: Page) {
        this.page = page;
        this.linkMyAccount = page.locator("a[title='My Account']");
        this.linkRegister = page.locator("a:has-text('Register')");
        this.linkLogin = page.locator("a:has-text('Login')");
        this.textSearch = page.locator("input[name='search']");
        this.buttonSearch = page.locator("#search button");
    }
    // Validation method
    async isHomePageDisplayed(): Promise<boolean> {
        return await this.linkMyAccount.isVisible();
    }
    // Action methods
    async clickMyAccount(): Promise<void> {
        await this.linkMyAccount.click();
    }

    async clickRegister(): Promise<void> {
        await this.linkRegister.click();
    }

    async clickLogin(): Promise<void> {
        await this.linkLogin.click();
    }

    async enterProductName(productName: string): Promise<void> {
        await this.textSearch.fill(productName);
    }

    async clickSearch(): Promise<void> {
        await this.buttonSearch.click();
    }
}
