# Next.js template

This is a Next.js template with shadcn/ui.

## Adding components

To add components to your app, run the following command:

```bash
npx shadcn@latest add button
```

This will place the ui components in the `components` directory.

## Using components

To use the components in your app, import them as follows:

```tsx
import { Button } from "@/components/ui/button"
```

## Design reference

[Open the Hireloop Figma export](design/hireloop.fig) by importing it into Figma.
The homepage currently renders the navigation from `components/Navbar.tsx` and
the hero from `components/hero.tsx`. The job search submits `q` and `location` to
`/jobs`, which still needs a route and results implementation.
