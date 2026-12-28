# UniDoc

UniDoc is a small Vue 3 demo for sharing academic documents and assignments. It uses JavaScript, Vue Router, and browser LocalStorage. There is no backend.

## Run the project

```sh
pnpm install
pnpm dev
```

Open the local address printed by Vite. The document library route is `/documents`.

To make a production build:

```sh
pnpm build
```

## Main files

- `src/main.js` starts Vue and lists the page routes.
- `src/App.vue` shows the shared header, sidebar, and current page.
- `src/data.js` contains sample data and small LocalStorage save/load functions.
- `src/components` contains the header, sidebar, table, search box, and document card.
- `src/views` contains one Vue file for each page.
- `src/global.css` contains shared layout and color styles. `Assignments.vue` has scoped styles for its own assignment layout.

## Demo notes

Use the role selector in the top bar to preview Admin, Teacher, and Student screens. Data changes are saved in LocalStorage on this browser only. They do not appear on other computers. Uploaded file contents are not stored; assignment downloads use a small demo file.
