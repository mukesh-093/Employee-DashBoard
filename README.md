# Employee Insights Dashboard

A React TypeScript application for employee data visualization with authentication, virtualization, camera integration, and custom SVG charts.

## Features

- **Secure Authentication**: Login with persistent session using localStorage.
- **High-Performance Grid**: Custom virtualization for large datasets.
- **Identity Verification**: Camera capture and signature overlay.
- **Data Visualization**: Custom SVG charts and simple map representation.

## Intentional Bug

**Location**: `src/components/List.tsx`, `handleScroll` function.

**Description**: The `setDummy(dummy + 1)` call in `handleScroll` causes unnecessary re-renders on every scroll event, leading to performance degradation. This is a stale closure issue where the state update triggers a re-render loop during scrolling.

**Why**: To demonstrate a common performance pitfall in React event handlers without proper memoization or debouncing.

## Virtualization Math

The virtualization calculates visible rows based on scroll position:

- `startIndex = max(0, floor(scrollTop / ROW_HEIGHT) - BUFFER)`
- `endIndex = min(data.length, startIndex + ceil(containerHeight / ROW_HEIGHT) + BUFFER)`
- Only renders items from `startIndex` to `endIndex` to improve performance for large lists.

## Setup

1. Clone the repository.
2. Run `npm install`.
3. Run `npm start`.

## Credentials

- Username: testuser
- Password: Test123

## API

Fetches data from `https://backend.jotish.in/backend_dev/gettabledata.php` with POST payload `{"username":"test", "password":"123456"}`.
