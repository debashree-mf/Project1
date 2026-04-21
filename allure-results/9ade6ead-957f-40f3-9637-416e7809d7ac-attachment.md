# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Mytest.spec.js >> end to end test
- Location: test\Mytest.spec.js:9:6

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.textContent: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.shopping_cart_link>span')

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
      - button "Go back Back to products" [ref=e16] [cursor=pointer]:
        - img "Go back" [ref=e17]
        - text: Back to products
    - generic [ref=e20]:
      - img "Sauce Labs Backpack" [ref=e22]
      - generic [ref=e23]:
        - generic [ref=e24]: Sauce Labs Backpack
        - generic [ref=e25]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
        - generic [ref=e26]: $29.99
        - button "Add to cart" [ref=e27] [cursor=pointer]
  - contentinfo [ref=e28]:
    - list [ref=e29]:
      - listitem [ref=e30]:
        - link "Twitter" [ref=e31] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e32]:
        - link "Facebook" [ref=e33] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e34]:
        - link "LinkedIn" [ref=e35] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e36]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | const { expect } = require("@playwright/test");
  2  | 
  3  | exports.ProductPage=class ProductPage{
  4  | 
  5  |     constructor(page){
  6  | 
  7  |     this.page=page;
  8  |     this.backToProducts='#back-to-products';
  9  |     this.addToCart ='[data-test="add-to-cart"]';
  10 |     this.cart='.shopping_cart_link';
  11 |     this.cartItem='.shopping_cart_link>span';
  12 |     }
  13 | 
  14 |     async addProductToCart(itemcount){
  15 |     
  16 |         //verify product details page is loaded
  17 | 
  18 |         await expect(this.page.locator(this.backToProducts)).toBeVisible();
  19 |         await this.page.locator(this.addToCart).click
> 20 |         await expect(await this.page.locator(this.cartItem).textContent()).toBe(itemcount);
     |                                                             ^ Error: locator.textContent: Test timeout of 30000ms exceeded.
  21 |         await this.page.locator(this.cart).click();
  22 |     
  23 |     }
  24 |     
  25 | }
```