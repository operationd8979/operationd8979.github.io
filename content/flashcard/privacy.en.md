---
title: FlashCard Privacy Policy
updated: 2026-12-27
---

This policy explains how the **FlashCard** app (Android, package `com.flashcard`) handles data. In short: your cards stay between your phone and your own Google Drive. We run no servers and receive none of your data. The app has no ads, no analytics and no crash reporting.

## 1. Google account data the app uses

- **Your account ID and email address**: to show which account is signed in and to keep each account's cards apart on the phone.
- **Flashcard files in your Google Drive**, through the `drive.file` permission: only files that were created with, or opened by, FlashCard's Google project. The app cannot see any other file in your Drive.

The app reads the cards in those Google Sheets files and writes back only your study progress: the level, the number of reviews and the time of the last review of a card. It never creates or deletes files.

## 2. Where the data is kept

Cards and progress are stored on your phone so you can study offline, protected by Android's app sandbox. Sign-in tokens are kept in Android's secure storage. Data travels directly between your phone and Google over an encrypted connection.

If you enter an access code for updates, the app keeps it only on your phone, encrypted with a key held by Android, and leaves it out of backups.

## 3. Sharing

We do not collect, sell or share your data, and we do not use it for advertising or to train AI models. FlashCard's use of information received from Google APIs adheres to the [Google API Services User Data Policy](https://developers.google.com/terms/api-services-user-data-policy), including the Limited Use requirements.

## 4. App updates

The app contacts GitHub to look for a new version: when you open it, when you ask it to, and about once a day in the background while the daily check is on. It downloads a version only after you agree. The requests carry the access code you entered, which only lets the app read its own update files. They contain none of your cards and nothing about your Google account. Like any website, GitHub sees your phone's IP address; its [privacy statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) explains how it handles that. You can turn the daily check off or remove the access code in the app's settings; without a code the app does not contact GitHub.

Android asks for two permissions for this. **Installing apps from this source** is needed only when you choose to update, because the app hands the new version to Android's installer itself. **Notifications** are asked for once an access code is stored, and only tell you about a new version or an update that has finished. Neither sends any data, and without them you can still study.

Versions up to 1.0.5 check a public Google Drive link instead. That request also contains none of your cards or account data.

## 5. Deleting data and removing access

- Signing out removes the sign-in tokens. The cards stay on the phone, hidden, for the next time that account signs in.
- Removing the access code in the app's settings deletes it from the phone.
- Uninstalling the app or clearing its data deletes everything it keeps on the phone. Your files in Google Drive are not touched.
- You can remove the app's access at any time in your [Google Account](https://myaccount.google.com/connections).

## 6. Children

The app is not directed at children under 13 and does not knowingly collect data from children.

## 7. Changes to this policy

When this policy changes, we update this page and the "Last updated" date above.

## 8. Contact

Privacy questions or requests: Hoàng Dũng IT, email [hoangdung.proelsalo@gmail.com](mailto:hoangdung.proelsalo@gmail.com).
