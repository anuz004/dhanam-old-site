# Tamil Nadu Map with Interactive Pins

A fully functional Next.js component that displays an interactive map of Tamil Nadu with clickable pins for different districts.

## Features

- **Interactive Map**: Displays Tamil Nadu map with overlay pins
- **Clickable Pins**: Click any pin to view district details
- **Modal Popup**: Shows district information in a styled popup
- **Responsive Design**: Works on all screen sizes
- **TypeScript Support**: Fully typed with interfaces
- **Tailwind CSS**: Clean, modern styling

## Usage

```tsx
import TamilNaduMapWithPins from "./components/branch/TamilNaduMapWithPins";

const districts = [
  {
    id: "chennai",
    x: 75, // percentage from left
    y: 35, // percentage from top
    districtName: "Chennai",
    details: "Capital city of Tamil Nadu..."
  }
  // ... more districts
];

export default function MapPage() {
  return (
    <TamilNaduMapWithPins
      mapImage="/images/branch/tamilnadu-map.png"
      pins={districts}
    />
  );
}
```

## Props

- `mapImage` (string): Path to Tamil Nadu map image
- `pins` (Pin[]): Array of pin objects with:
  - `id`: Unique identifier
  - `x`: Horizontal position (0-100%)
  - `y`: Vertical position (0-100%)
  - `districtName`: Display name
  - `details`: Description text

## How It Works

### Pin Positioning
- Uses absolute positioning with percentage coordinates
- Pins are positioned relative to the map container
- `transform: translate(-50%, -100%)` centers pins and positions them above the point

### Popup Logic
- Click handler captures mouse position and pin data
- Modal overlay prevents interaction with background
- Click outside popup or X button closes it
- Event propagation stopped on popup content

### Responsive Design
- Map container uses aspect ratio for consistent sizing
- Pins scale with hover effects
- Modal is centered and responsive on all devices

## Required Images

Place these images in your `public/images/branch/` folder:
- `tamilnadu-map.png`: Tamil Nadu state map
- `pin.png` (optional): Custom pin icon if not using CSS pins

## Example Data

The component includes sample data for 6 major Tamil Nadu districts with approximate coordinates based on their geographical positions on the map.