## Getting Started

## 📦 Project Overview

This is a **Next.js product dashboard application** built using:

- Next.js
- TypeScript
- Redux
- Redux Saga
- Material UI
- Jest + React Testing Library

1. Before running the project, install all packages:

yarn install

# or

npm install

# or

pnpm install

2. This project requires Node.js v20+.

If you don’t have Node installed:

### Install NVM (MacOS)

```bash
brew install nvm
```

Then install Node 20:

```bash
nvm install 20
nvm use 20
```

3. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

4. Unit Testing

Run:

```bash
yarn test
```

to execute all unit tests in the project to make sure the application is working correctly and no existing features are broken after code changes.

if want to check for coverage:

```bash
yarn test:coverage
```

if want test specific file:

```bash
yarn test xxx.test.tsx
```

5. Tech Stack Chosen

# Next.js

Provide server side rendering & better SEO optimization

# Typescript

Imporove code readability

# Redux & Redux Saga

Global State Manager & Redux Saga used for manage side effect such as API calling
Uses selectors and memoization to prevent unnecessary re-renders

# Material UI

fast UI Development & Consistent design system

6. Public Api Usage & where did i use

This project uses FakeStoreAPI specifically only: https://fakestoreapi.com/carts
It is used to:
Display mock product data & Simulate user-product relationships.
**The Data is only for frontend display & simulation**

7. Folder Structure

src/
├ tests/
├ app/
├ screen/
├ interface/
├ mock/
├ constant/
├ components/
├ sagas/
├ slice/
├ services/
├ hooks/
├ validator/

# app/

mainly use for next.js routing configuration

# tests/

use for unit testing

# screen/

screen folder consist of each of the screen in the project
Instead of having huge pages inside app/, split them into feature screens.

screen/
├ login/
├ product/
├ order/
├ dashboard/

# components/

contains shared/reuseable UI components used across multiple screens.

# slice/(reducers)

folder manages global state & handle state updates.

# sagas/

responsible for API calls & another purpose is improves maintainability so the UI components stay clean.
