# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Mytest.spec.js >> end to end test
- Location: test\Mytest.spec.js:9:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "$32.99"
Received: "Total: $32.39"
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
        - generic [ref=e14]: "1"
      - generic [ref=e16]: "Checkout: Overview"
    - generic [ref=e18]:
      - generic [ref=e19]:
        - generic [ref=e20]: QTY
        - generic [ref=e21]: Description
        - generic [ref=e22]:
          - generic [ref=e23]: "1"
          - generic [ref=e24]:
            - link "Sauce Labs Backpack" [ref=e25] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e26]: Sauce Labs Backpack
            - generic [ref=e27]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e29]: $29.99
      - generic [ref=e30]:
        - generic [ref=e31]: "Payment Information:"
        - generic [ref=e32]: "SauceCard #31337"
        - generic [ref=e33]: "Shipping Information:"
        - generic [ref=e34]: Free Pony Express Delivery!
        - generic [ref=e35]: Price Total
        - generic [ref=e36]: "Item total: $29.99"
        - generic [ref=e37]: "Tax: $2.40"
        - generic [ref=e38]: "Total: $32.39"
        - generic [ref=e39]:
          - button "Go back Cancel" [ref=e40] [cursor=pointer]:
            - img "Go back" [ref=e41]
            - text: Cancel
          - button "Finish" [ref=e42] [cursor=pointer]
  - contentinfo [ref=e43]:
    - list [ref=e44]:
      - listitem [ref=e45]:
        - link "Twitter" [ref=e46] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e47]:
        - link "Facebook" [ref=e48] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e49]:
        - link "LinkedIn" [ref=e50] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e51]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | const { expect } = require("@playwright/test");
  2  | 
  3  | exports.CheckoutPage= class CheckoutPage{
  4  | 
  5  | constructor(page){
  6  |     this.page=page;
  7  |     this.firstName='#first-name';
  8  |     this.lastName='#last-name';
  9  |     this.zip='#postal-code';
  10 |     this.cancelButton='#cancel';
  11 |     this.continueButton='#continue';
  12 |     this.finishButton='#finish';
  13 |     this.totalPricetext="//div[normalize-space()='Price Total']";
  14 |     this.totalPrice='.summary_total_label';
  15 | 
  16 |     this.orderCompleteMsg='.complete-header';
  17 |     this.backToHome='#back-to-products';
  18 | 
  19 | 
  20 | }
  21 | 
  22 | async productCheckout(firstName,lastName,zip){
  23 | 
  24 | await this.page.locator(this.firstName).fill(firstName);
  25 | await this.page.locator(this.lastName).fill(lastName);
  26 | await this.page.locator(this.zip).fill(zip);
  27 | await this.page.locator(this.continueButton).click();
  28 | 
  29 | 
  30 | }
  31 | 
  32 | async verifyCheckoutInfo(totalprice){
  33 | 
  34 |     expect(await this.page.locator(this.totalPricetext).textContent()).toBe('Price Total');
> 35 |     expect(await this.page.locator(this.totalPrice).textContent()).toBe(totalprice);
     |                                                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  36 |     await this.page.locator(this.finishButton).click();
  37 | }
  38 | 
  39 | async verifyOrderConfirmation(){
  40 | 
  41 |     expect(await this.page.locator(this.orderCompleteMsg).textContent()).toBe('Thank you for your order!');
  42 |     await this.page.locator(this.backToHome).click();
  43 | }
  44 | 
  45 | }
```