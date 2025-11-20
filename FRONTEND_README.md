# React Frontend for Quotes Scraper

This directory contains React TypeScript components to display the quotes from your Java backend API.

## 📁 Files Created

- **Results.tsx** - Main React component with TypeScript
- **Results.css** - Beautiful styling with animations and gradients
- **App.example.tsx** - Example usage in your React app

## 🎨 Features

### ✅ Functional Features
- **Live API Integration**: Fetches quotes from your Java backend
- **Search Functionality**: Search quotes by text or author
- **Author Filter**: Filter quotes by specific authors
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Error Handling**: Displays user-friendly error messages
- **Loading States**: Shows spinner while fetching data

### ✅ Visual Features
- **Premium Design**: Modern gradient background
- **Smooth Animations**: Card hover effects and transitions
- **Card Layout**: Beautiful grid layout with quote cards
- **Typography**: Clean, readable fonts
- **Accessibility**: Keyboard navigation support

## 🚀 How to Use

### Option 1: Add to Existing React Project

1. **Copy the files** to your React project:
   ```
   src/
   ├── components/
   │   ├── Results.tsx
   │   └── Results.css
   └── App.tsx
   ```

2. **Import and use in your App.tsx**:
   ```tsx
   import Results from './components/Results';
   import './components/Results.css';

   function App() {
     return <Results apiUrl="http://localhost:8080/quotes" />;
   }
   ```

3. **Make sure your backend is running**:
   ```powershell
   & "C:\Program Files\Java\jdk-21\bin\java.exe" -jar target\quotescraper-0.0.1-SNAPSHOT.jar
   ```

4. **Start your React app**:
   ```bash
   npm start
   ```

### Option 2: Create New React App

If you don't have a React project yet:

```bash
# Create new React app with TypeScript
npx create-react-app quotes-frontend --template typescript

# Navigate to the project
cd quotes-frontend

# Copy Results.tsx and Results.css to src/

# Update src/App.tsx to use Results component

# Start the app
npm start
```

## 📊 Component Props

### `Results` Component

```tsx
interface ResultsProps {
  apiUrl?: string;  // API endpoint URL (default: 'http://localhost:8080/quotes')
}
```

**Usage Examples:**

```tsx
// Default URL (localhost:8080)
<Results />

// Custom URL
<Results apiUrl="https://your-api.com/quotes" />
```

## 🎯 Quote Data Format

The component expects this JSON format from the API:

```json
[
  {
    "id": 1,
    "text": "The quote text here",
    "author": "Author Name"
  },
  ...
]
```

## 🛠️ Customization

### Change Colors

Edit `Results.css` to customize the color scheme:

```css
/* Main gradient background */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* Card hover color */
background: linear-gradient(90deg, #667eea, #764ba2);
```

### Change Layout

Adjust the grid layout in `Results.css`:

```css
.quotes-grid {
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 1.5rem;
}
```

### Add More Features

You can extend the component with:
- Pagination
- Favorite quotes
- Share functionality
- Export to PDF
- Dark/Light theme toggle

## 🔧 Troubleshooting

### CORS Issues

If you get CORS errors, add this to your Spring Boot application:

**Create** `src/main/java/com/example/quotescraper/WebConfig.java`:

```java
package com.example.quotescraper;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/quotes")
                .allowedOrigins("http://localhost:3000")
                .allowedMethods("GET");
    }
}
```

### API Not Responding

Make sure your Java backend is running:

```powershell
# Check if running
netstat -ano | findstr :8080

# If not running, start it
& "C:\Program Files\Java\jdk-21\bin\java.exe" -jar target\quotescraper-0.0.1-SNAPSHOT.jar
```

## 📱 Screenshots

The component will display:

1. **Header**: Title and total quote count
2. **Filters**: Search bar and author dropdown
3. **Quote Cards**: Grid of beautiful quote cards with:
   - Quote text with quotation marks
   - Author name
   - Quote ID badge
   - Hover animations

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 📄 License

This frontend code is part of the Java Quote Scraper project.

---

**Need Help?** Check the browser console for error messages if the component doesn't load properly.
