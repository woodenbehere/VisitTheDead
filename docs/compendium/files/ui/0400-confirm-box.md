---
title: The Are you sure? box
summary: One confirmation box for unmarking, deleting, removing, restoring and clearing.
---
Every step that loses something asks first through this box: unmarking a visit, deleting a visit or a photo's visit, removing a loved one, restoring a backup, clearing history.

@@ ^
What to do on **Yes**, and on **No** (often: reopen the screen the box was asked from).

@@ confirmBox
**`confirmBox(title, text, yes, cb, cancelCb, yesCls)`** fills in the box and shows it. The Yes button is rose-coloured for destructive steps; adding a shared loved one passes `primary` so its **Add** button looks like an ordinary action.

@@ "$('confirmNo').onclick"
**Keep it** closes the box and runs the cancel step, if there is one.

@@ "$('confirmYes').onclick"
**Yes** closes the box and runs the action. Both clear the stored steps first, so a second tap can't run them twice.
