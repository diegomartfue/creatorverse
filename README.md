# WEB103 Prework - *Creatorverse*

Submitted by: **👉🏿 Diego Martinez**

About this web app: **A React + Supabase app for discovering and managing your favorite content creators. Browse creators, view their profiles, add new ones, and edit or delete existing entries — all backed by a live Postgres database.**

Time spent: **👉🏿 3** hours

## Required Features

The following **required** functionality is completed:

- [x] **A logical component structure in React is used to create the frontend of the app**
- [x] **At least five content creators are displayed on the homepage of the app**
- [x] **Each content creator item includes their name, a link to their channel/page, and a short description of their content**
- [x] **API calls use the async/await design pattern via Axios or fetch()**
- [x] **Clicking on a content creator item takes the user to their details page, which includes their name, url, and description**
- [x] **Each content creator has their own unique URL**
- [x] **The user can edit a content creator to change their name, url, or description**
- [x] **The user can delete a content creator**
- [x] **The user can add a new content creator by entering a name, url, or description and then it is displayed on the homepage**

The following **optional** features are implemented:

- [x] Picocss is used to style HTML elements
- [x] The content creator items are displayed in a creative format, like cards instead of a list
- [x] An image of each content creator is shown on their content creator card

The following **additional** features are implemented:

* [x] Responsive 3-column card grid (collapses to 2 on tablet, 1 on mobile)
* [x] Hover lift effect on creator cards
* [x] Placeholder image showing the creator's initial when no image URL is provided
* [x] Inline client-side form validation with per-field error messages
* [x] Sticky nav with backdrop blur for cohesive layout
* [x] `window.confirm` guard before deleting a creator
* [x] `aria-busy` loading spinners on buttons and fetch states
* [x] Description text clamped to 3 lines on cards for uniform grid height

## Video Walkthrough

Here's a walkthrough of implemented required features:

👉🏿<img src='./walkthrough.gif' title='Video Walkthrough' width='' alt='Video Walkthrough' />

<!-- Replace this with whatever GIF tool you used! -->
GIF created with [LiceCap](https://www.cockos.com/licecap/)

<!-- Recommended tools:
[Kap](https://getkap.co/) for macOS
[ScreenToGif](https://www.screentogif.com/) for Windows
[peek](https://github.com/phw/peek) for Linux. -->

## Notes

- Supabase's JS client was used in place of Axios/fetch directly; all queries follow the async/await pattern via the client library.
- PicoCSS classless build is loaded via CDN so no custom class names are needed for base element styling.
- React Router v6's `useRoutes` hook handles all four routes (`/`, `/creator/:id`, `/edit/:id`, `/new`).

## License

Copyright 2024 👉🏿 your name here

Licensed under the Apache License, Version 2.0 (the "License"); you may not use this file except in compliance with the License. You may obtain a copy of the License at

> http://www.apache.org/licenses/LICENSE-2.0

Unless required by applicable law or agreed to in writing, software distributed under the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the License for the specific language governing permissions and limitations under the License.
