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
