# React Custom Hook - useFetch

A complete React project demonstrating a custom `useFetch` hook for fetching data from APIs with built-in error handling and loading states.

## Project Structure

```
src/
├── hooks/
│   └── useFetch.js          # Custom hook for fetching data
├── components/
│   ├── PhotoGallery.js      # Component that uses useFetch hook
│   └── PhotoGallery.css     # Styling for PhotoGallery
├── App.js                   # Main App component
├── App.css                  # App styles
└── index.js                 # Entry point
```

## Features

### useFetch Hook

The `useFetch` custom hook simplifies API data fetching with the following features:

- **Parameters**: Accepts a URL string
- **Returns**:
  - `data`: The fetched data (null if not loaded or error occurred)
  - `loading`: Boolean indicating fetch status
  - `error`: Error message (null if no error)

**Key Implementation Details**:
- Uses `useState` for managing data, loading, and error states
- Uses `useEffect` to trigger fetch when URL changes
- Uses `useCallback` to memoize the fetch function
- Includes proper error handling for network failures and HTTP errors
- Validates URL parameter before fetching

### PhotoGallery Component

A demo component that showcases the `useFetch` hook:

- Fetches photos from JSONPlaceholder API
- Displays loading spinner while fetching
- Shows error messages if fetch fails
- Displays photos in a responsive grid layout
- Includes smooth animations and hover effects

## Installation & Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

### 3. Build for Production
```bash
npm build
```

## How to Use the useFetch Hook

```jsx
import useFetch from '../hooks/useFetch';

function MyComponent() {
  // Use the hook with any API URL
  const { data, loading, error } = useFetch(
    'https://jsonplaceholder.typicode.com/posts'
  );

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;
  
  return (
    <div>
      {data && data.map(item => (
        <div key={item.id}>{item.title}</div>
      ))}
    </div>
  );
}
```

## API Testing

The project uses **JSONPlaceholder** - a free fake REST API for testing:

- Photos: `https://jsonplaceholder.typicode.com/photos`
- Posts: `https://jsonplaceholder.typicode.com/posts`
- Users: `https://jsonplaceholder.typicode.com/users`
- Comments: `https://jsonplaceholder.typicode.com/comments`

## Error Handling

The hook handles various error scenarios:

- **Network Errors**: Connection failures
- **HTTP Errors**: Non-200 status codes
- **JSON Parse Errors**: Malformed response data
- **Missing URL**: Validates URL parameter

## Styling

The PhotoGallery component includes:

- Modern gradient background
- Responsive grid layout
- Smooth hover animations
- Loading spinner animation
- Mobile-friendly design
- Professional color scheme

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Key Concepts Demonstrated

✅ Custom React Hooks
✅ useState Hook
✅ useEffect Hook
✅ useCallback Hook
✅ Async/Await
✅ Error Handling
✅ Loading States
✅ CSS Grid & Flexbox
✅ Responsive Design
✅ Component Composition

## Future Enhancements

- Add retry functionality
- Implement request cancellation
- Add caching mechanism
- Support for different HTTP methods (POST, PUT, DELETE)
- Add request headers customization
- Implement pagination support

## License

This project is open source and available for educational purposes.
