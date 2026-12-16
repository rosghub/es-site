---
title: "Project Editor"
description: "How to use the EstimateSync Project Editor: add rooms, painting items, photos, and pricing, then review and send the estimate."
audience: "signed-up users; estimators"
"intended URL": "/docs/guide/project-editor"
"review status": "needs product review"
"publish status": "ready for staging"
---

# Project Editor

The Project Editor is your estimating workspace — the place you'll spend most of your time inside a project. It pulls together rooms, pricing, totals, notes, client info, and review tools for the current project version.

## Add Rooms

Rooms are the core building blocks of an estimate. EstimateSync supports four room types: **Interior**, **Exterior**, **Single Wall**, and **Deck**.

Each type drives calculations differently:

- **Interior** uses length, width, and height to calculate ceiling area, wall area, and perimeter.
- **Exterior** uses the same dimensions for exterior wall area and perimeter.
- **Single Wall** focuses on a single wall surface.
- **Deck** uses length and width for floor area and perimeter.

To add a room, give it a name, pick the room type, enter your dimensions, and choose any starting painting options the setup flow presents.

## Measure Room Dimensions with Camera

On a supported Android device, tap **Measure with Camera** while adding a room or editing its setup. Your manual dimension fields stay available, so you can still enter or fine-tune any value yourself.

### Pin Drop Measuring

The first time you open it, the **Pin Drop Measuring** guide explains the workflow. For each dimension:

1. Move your phone slowly until the reticle is ready.
2. Drop the first pin at one edge.
3. Aim at the opposite edge and drop the second pin.
4. Continue through the remaining dimensions, or select one you've completed to measure it again.

The available dimensions follow the room type: Interior and Exterior use length, width, and height; Single Wall uses width and height; Deck uses length and width.

### Apply Measurements or Return to Manual Entry

Tap **Done** to bring completed measurements back to the room. Dimensions you skip keep their existing values. If camera access or tracking isn't available, use the on-screen retry guidance or go back to manual entry. Review the measurements before saving the room.

## Use Room Defaults

Room Defaults save you from repeating the same setup every time you create a new room. You can pre-set things like setup time, dimensions, default coats, and default item selections for the current project and version.

A default coat count of zero means Not Included: painting items still linked to that default stay out of your totals until you raise the default again. The Items reference explains how item-level inclusion and default links interact.

Some defaults save when you update them in a Properties view; others — like default item choices — save immediately. For organization-wide default policies, head to Account Settings.

## Edit Room Work

Open any room to fine-tune its setup, repairs, painting, and photos. Setup time feeds into your labor totals as long as the current version has a labor rate set.

The painting and repair/prep sections contain your item rows, warnings, running totals, and controls for adding new items. Some item values stay linked to room dimensions, default coats, or current rates — so when those change, your items update automatically. For a deeper look at item types, fields, warnings, and saved templates, check the Items reference.

Setting a paint item's coats to zero keeps it in the room as **Not Included** — it drops out of room totals without being deleted, so excluded scope stays visible on the estimate and work order.

You can attach room photos from your camera or photo gallery. Review your photo visibility choices before counting on a photo to appear in customer-facing or crew-facing output.

## Adjust Pricing and Discounts

The Pricing area is where you dial in rates and apply discounts. Your rate summary shows:

- [Time and labor
- Materials
- Final price, gross profit, and margin

You can adjust labor and paint material rates for the current version, and EstimateSync recalculates totals instantly.

Discounts reduce the final price and update the total discount percentage. If the project version has been sent or sold, it's locked — you'll need to create a revision before editing rates, discounts, rooms, or items.

## Review Totals and Output

Project Totals give you a snapshot of labor, materials, final price, gross profit, and target time. The Estimate Breakdown goes deeper, separating out pricing, time estimates, repairs, painting, and paint requirements.

Use the Review area to preview your estimate and scope output. Keep in mind that a draft preview isn't a customer link — sharing estimates and invoices with customers is part of the project lifecycle.

## Related Pages

- Projects guide](/docs/guide/projects-estimates-invoices)
- [Items reference](/docs/reference/items)
- [Account settings guide](/docs/guide/account-settings)
