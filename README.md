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

---
