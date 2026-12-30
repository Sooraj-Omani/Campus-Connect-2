# Campus Connect – Campus Events and Society Portal

ICT Lab project (BS Computer Science, IoBM). This is a front-end website built with HTML, CSS and JavaScript only. It has 18 pages.

## How to run
1. Unzip the folder.
2. Double-click `index.html` to open it in Chrome, Edge or Firefox.

You don't need a server, an internet connection or any installation.

**Demo login:** `demo.student@campusconnect.demo` with any password of 6 or more characters. You can also register a new profile on `register.html`.

## Folder structure
```
campus-connect/
├── index.html … feedback.html   18 pages (see table below)
├── css/style.css                one shared stylesheet for every page
├── js/data.js                   sample events, societies, announcements, gallery
├── js/common.js                 shared helpers: navigation, storage, validation, cards
├── js/pages/*.js                one script per page
└── images/gallery/*.svg         placeholder illustrations (replace with real photos)
```

## Page allocation (from the proposal)
| # | Page | File | Script | Member |
|---|------|------|--------|--------|
| 1 | Home | index.html | home.js | Salafa |
| 2 | About Us | about.html | about.js | Salafa |
| 3 | Student Login | login.html | login.js | Salafa |
| 4 | Student Registration | register.html | register.js | Salafa |
| 5 | Events Dashboard | events-dashboard.html | events-dashboard.js | Sadia Abrar |
| 6 | Upcoming Events | upcoming-events.html | upcoming-events.js | Sadia Abrar |
| 7 | Event Details | event-details.html | event-details.js | Sadia Abrar |
| 8 | Event Registration | event-registration.html | event-registration.js | Sadia Abrar |
| 9 | Societies Directory | societies.html | societies.js | Sufhan Shahid |
| 10 | Society Details | society-details.html | society-details.js | Sufhan Shahid |
| 11 | Join a Society | join-society.html | join-society.js | Sufhan Shahid |
| 12 | Activities & Gallery | gallery.html | gallery.js | Sufhan Shahid |
| 13 | Announcements | announcements.html | announcements.js | Sooraj Omani |
| 14 | Student Dashboard / My Registrations | my-dashboard.html | my-dashboard.js | Sooraj Omani |
| 15 | Contact Us | contact.html | contact.js | Sooraj Omani |
| 16 | Admin Dashboard | admin.html | admin.js | Sooraj Omani |
| 17 | FAQ | faq.html | faq.js | Shared |
| 18 | Feedback | feedback.html | feedback.js | Shared |

Each HTML file begins with a comment that states its page number and the member it is assigned to.

## JavaScript features
- **Search and filters:** keyword search, category filters, date range, sorting and a "show completed" option (pages 5, 6, 9, 12 and 13).
- **Form validation:** required fields, email format, student ID format (`STD_12345`), Pakistani mobile number format, password strength and matching, character counters, and inline error messages (pages 3, 4, 8, 11, 15 and 18).
- **Business rules:**
  - Each event has a seat limit.
  - A student cannot register twice for the same event or apply twice to the same society.
  - Completed events cannot be registered for.
- **localStorage (demo data):**
  - Registrations, applications, messages, feedback and profiles are saved in the browser.
  - My Dashboard and the Admin Dashboard read these records back.
  - Students can cancel registrations and withdraw applications.
- **Admin Dashboard:**
  - Add, edit and delete events, societies and announcements.
  - Approve or reject society applications.
  - View contact messages and feedback.
  - Changes appear on the public pages in the same browser.
  - "Reset all demo data" restores the defaults.
- **Interface:**
  - FAQ accordion with search.
  - Gallery lightbox with keyboard navigation.
  - Tabs that support arrow keys.
  - Toast messages.
  - Mobile menu with a hamburger button.
- **Responsive and accessible:**
  - Layouts adapt to desktop, tablet and phone.
  - Skip link, visible focus outlines, ARIA labels on tabs, accordion and dialogs, and live regions for messages.

## Limits
- There is no server, database or real authentication.
- Passwords are checked for format but are **never stored**.
- Data stays in the browser that entered it. Clearing browser data removes it.
- The Admin Dashboard has no access control. The page labels itself as a front-end sample.
- Contact and feedback forms do not send email.

## Editing content
- **Events, societies, announcements and gallery:** edit the arrays in `js/data.js`.
- **Seeing your edits:** if the Admin Dashboard has been used in a browser, click "Reset all demo data" there to load the new defaults.
- **Gallery images:** replace the files in `images/gallery/` with real campus photos (JPG or PNG are fine). Update the `src` paths in `GALLERY` and credit each photographer in the caption.
- **Event dates:** events are dated December 2026 to March 2027. Pages decide "upcoming" from today's date, so move the dates forward if you present after March 2027.
