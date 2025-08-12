# Admin Dashboard

A fully responsive, modern, and reusable dashboard template built with Next.js, Tailwind CSS v4, and ShadCN UI components.

## ✨ Features

- **Modern Design**: Clean, professional interface with Apple-inspired design tokens
- **Fully Responsive**: Mobile-first approach with responsive sidebar and navigation
- **Theme System**: Light/Dark theme support with CSS variables and localStorage persistence
- **Component Library**: Reusable UI components built with Radix UI primitives
- **TypeScript**: Full type safety throughout the application
- **Accessibility**: ARIA attributes and semantic HTML for better accessibility
- **Performance**: Optimized with Next.js 15 and modern React patterns

## 🏗️ Architecture

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (Button, Card, Input, etc.)
│   └── layout/         # Layout components (Header, Sidebar, Footer)
├── features/            # Feature-specific components (StatsCard, ChartCard, etc.)
├── hooks/               # Custom React hooks
├── utils/               # Utility functions
├── constants/           # Application constants
├── styles/              # CSS files and theming
└── app/                 # Next.js app directory
    ├── dashboard/       # Dashboard page
    ├── settings/        # Settings page
    └── profile/         # Profile page
```

## 🎨 Theming System

The dashboard uses a sophisticated theming system with CSS variables:

- **`globals.css`**: Global design tokens (colors, spacing, typography)
- **`theme-light.css`**: Light theme component colors
- **`theme-dark.css`**: Dark theme component colors

All colors reference global variables, making it easy to customize the entire design system by editing just `globals.css`.

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd admin-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📱 Responsive Design

- **Mobile**: Collapsible sidebar with hamburger menu
- **Tablet**: Optimized layout for medium screens
- **Desktop**: Full sidebar with expanded navigation

## 🧩 Components

### Core Components

- **Button**: Multiple variants (primary, secondary, ghost, destructive)
- **Card**: Flexible card component with header, body, and footer
- **Input**: Form inputs with proper styling and focus states
- **Avatar**: User avatar with fallback support
- **Switch**: Toggle component for settings

### Layout Components

- **Header**: Navigation bar with search, theme toggle, and user menu
- **Sidebar**: Collapsible navigation with active states
- **Footer**: Minimal footer with links and branding
- **DashboardLayout**: Main layout wrapper

### Feature Components

- **StatsCard**: Display key metrics with trends
- **ChartCard**: Container for charts and data visualization
- **TableCard**: Data tables with proper styling
- **Breadcrumbs**: Navigation hierarchy

## 🎯 Customization

### Changing Colors

To customize the color scheme, edit `src/styles/globals.css`:

```css
:root {
  --color-apple-500: #your-color;
  --color-apple-600: #your-darker-color;
  /* ... other colors */
}
```

### Adding New Components

1. Create the component in `src/components/ui/`
2. Export it from `src/components/ui/index.ts`
3. Use it in your pages

### Adding New Pages

1. Create a new directory in `src/app/`
2. Add a `page.tsx` file
3. Use the `DashboardLayout` component

## 📊 Sample Pages

- **`/dashboard`**: Main dashboard with stats, charts, and recent activity
- **`/settings`**: Account and theme settings
- **`/profile`**: User profile management

## 🛠️ Built With

- [Next.js 15](https://nextjs.org/) - React framework
- [Tailwind CSS v4](https://tailwindcss.com/) - Utility-first CSS framework
- [Radix UI](https://www.radix-ui.com/) - Unstyled, accessible UI primitives
- [ShadCN UI](https://ui.shadcn.com/) - Component library
- [Framer Motion](https://www.framer.com/motion/) - Animation library
- [Lucide React](https://lucide.dev/) - Icon library
- [TypeScript](https://www.typescriptlang.org/) - Type safety

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For support and questions, please open an issue in the repository.
