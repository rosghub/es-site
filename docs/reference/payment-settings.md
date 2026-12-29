---
title: "Payment Settings"
description: "Reference for EstimateSync payment settings: payment links, deposits, cash and check recording, receipts, and payment requests."
audience: "signed-up users; account admins"
"intended URL": "/docs/reference/payment-settings"
"review status": "needs product review"
"publish status": "ready for staging"
---

# Payment Settings

[Payment Settings](/console/payments) define the organization-level defaults your payment request workflows use.

## Settings

| Setting | Purpose |
| --- | --- |
| Email receipts | Controls receipt behavior for recorded payments. |
| Default deposit | A fixed amount or percentage of the invoice total requested in the invoice email when a project is first sold. The send prompt lets you change or clear it on any sale until the deposit is paid. The amount is capped at the invoice balance. Blank means no deposit. |
| Cash/check instructions | Controls whether cash or check instructions appear in payment requests. |
| Payment links | Adds HTTPS payment options with user-facing labels. |

Project Payment Progress tracks requested, paid, refunded, and remaining amounts for each project.

Payment links are external payment options that open outside EstimateSync. They're configured with a label, an enabled state, and an HTTPS link.

## Related Pages

- [Account settings guide](/docs/guide/account-settings)
- [Projects guide](/docs/guide/projects-estimates-invoices)
- [Invoice and payment product page](/paint-estimate-app/payments)
