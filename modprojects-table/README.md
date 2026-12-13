## Mod version columns

`src/data/mods.ts` defines the shared version columns and their default API/range values. A mod's `versions` map lists only columns it supports; omitting a column leaves that cell blank. Use `true` when the column defaults apply, an object for deviations to its first API, or `apis` to provide one or two API slots for that column. In an `apis` override, omitted slots remain blank without collapsing a split default cell. A slot with `discontinued` and no `api` defaults to an empty API and displays its notice centered within that slot. Set `rangeMin: null` to explicitly clear a default range.

## Usage

```bash
$ npm install # or pnpm install or yarn install
```

### Learn more on the [Solid Website](https://solidjs.com) and come chat with us on our [Discord](https://discord.com/invite/solidjs)

## Available Scripts

In the project directory, you can run:

### `npm run dev`

Runs the app in the development mode.<br>
Open [http://localhost:5173](http://localhost:5173) to view it in the browser.

### `npm run build`

Builds the app for production to the `dist` folder.<br>
It correctly bundles Solid in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.<br>
Your app is ready to be deployed!

## Deployment

Learn more about deploying your application with the [documentations](https://vite.dev/guide/static-deploy.html)
