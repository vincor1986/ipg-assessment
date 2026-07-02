# Software Engineer Assessment Notes

## Part 1 – Bug Fixes

### Bug 1 – Should convert a GBP amount to pence by multiplying by 100

**File**

`lib/CheckoutForm.tsx`

**Cause**

The conversion logic for converting GBP values to pence values was missing

**Fix**

Added the conversion logic to the `getPriceInPence` function

---

### Bug 2 – Should throw "Payment service unavailable" when Stripe throws

**File**

`lib/CheckoutForm.tsx`

**Cause**

The only error being handled in the `createCheckoutSession` function was when a session URL was not returned by Stripe

**Fix**

Inside the `createCheckoutSession` function, wrapped the session creation logic in a try/catch block, to handle errors that Stripe throws during session creation.

---

### Bug 3 – Should re-enable the checkout button after a failed API call

**File**

`app/page.tsx`

**Cause**

The checkout button was disabled during loading state, and the loading state was not updated in failure cases inside the `handleCheckout` function

**Fix**

Inside the `handleCheckout` function, reset loading to `false` in failure cases

## Part 2 – Design decision

I chose to display the billing period selector as a tab with a sliding transition animation with the billing description shown below the selector. I opted to send the `billingPeriod` variable to the API route handler, and calculate prices on the server, so that the transaction price couldn't be manipulated on the client-side. Using TypeScript union types ("monthly" | "annual") to ensure correct acceptable values for the `billingPeriod` variable, type-safe across all components and functions that use it.

## Part 3 - If I had more time I would

- use a global variable (NEXT_PUBLIC_BASE_PRICE) for the `BASE_PRICE` so that changes could be made in one place and would update on both client-side and backend
- use constant variables for `MONTHLY` and `ANNUAL` to avoid any typos or mistakes across functions working with the `billingPeriod` variable
- improve accessiblity of the form (e.g. using semantic elements like <form>)
- add form validation with autofocus on errors to improve UX
- switch the Next.js API route to a server action for readability
