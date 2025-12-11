# DnD Slot Mosaic Viewer

A modern React application for visualizing and managing slot-based layouts in a mosaic grid format. This tool allows you to dynamically adjust the number of display slots (1, 4, 9, or 16) and view them in a responsive grid layout.

## Features

- **Dynamic Slot Layout**: Switch between 1, 4, 9, or 16 slot configurations
- **Responsive Grid Viewer**: Automatically adjusts grid columns and rows based on slot count
- **Sidebar Navigation**: Organized sidebar with favorites, locations, and items
- **Dark/Light Theme**: Toggle between dark and light modes
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS
- **Type-Safe**: Full TypeScript support for better development experience

## Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS v4** - Styling
- **shadcn/ui** - UI component library
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library

## Project Structure

```
src/
├── components/
│   ├── AppSidebar/          # Sidebar component with navigation
│   │   └── components/
│   │       └── Item/        # Sidebar item component
│   ├── Controlbar/          # Control panel with slot selector
│   ├── LayoutViewer/        # Main grid layout viewer
│   └── ui/                  # shadcn/ui components
├── contexts/
│   └── SlotContext.tsx      # React context for slot state management
├── hooks/
│   └── use-mobile.ts        # Mobile detection hook
├── lib/
│   └── utils.ts             # Utility functions
├── App.tsx                  # Main app component
└── main.tsx                 # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm (recommended) or npm/yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd dnd-slot-mosaic-viewer
```

2. Install dependencies:

```bash
pnpm install
```

3. Start the development server:

```bash
pnpm dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Changing Slot Count

1. Use the dropdown selector in the control bar at the top
2. Choose from 1, 4, 9, or 16 slots
3. The grid layout will automatically update to display the selected number of slots

### Theme Toggle

1. Click the sun/moon icon in the sidebar header
2. Toggle between light and dark themes

### Sidebar Navigation

The sidebar contains three sections:

- **Favorites**: Quick access to favorite items
- **Locations**: Location-based items
- **Items**: General items list

## Available Scripts

- `pnpm dev` - Start development server
- `pnpm build` - Build for production
- `pnpm preview` - Preview production build
- `pnpm lint` - Run ESLint

## Development

### Adding New Components

Components are organized in the `src/components` directory. UI components from shadcn/ui are located in `src/components/ui`.

### State Management

The application uses React Context API for state management. The `SlotContext` manages the current slot count and provides it throughout the application.

### Styling

The project uses Tailwind CSS v4 with CSS variables for theming. Custom styles can be added in `src/index.css`.

## Build

To create a production build:

```bash
pnpm build
```

The build output will be in the `dist` directory.

## License

This project is private and proprietary.
