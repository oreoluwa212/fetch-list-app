# 🌟 Enhanced User Directory

A modern, feature-rich React application for browsing and managing user profiles with advanced search, pagination, and detailed user information display.

## ✨ Features

### Core Functionality

- 🔍 **Real-time Search** - Search users by name, email, or company
- 📄 **Smart Pagination** - Efficient pagination with 6 users per page
- 🔗 **User Detail Modal** - Comprehensive user profile with contact and company info
- 📊 **Sorting** - Sort users by name, email, or company (ascending/descending)

### User Experience

- 📱 **Responsive Design** - Mobile-first approach with touch-friendly controls
- 🎨 **Modern UI** - Glassmorphism design with blur effects and smooth animations
- ♿ **Accessibility** - ARIA labels, keyboard navigation, and screen reader support
- 💫 **Loading States** - Beautiful skeleton loading animations
- 🚨 **Error Handling** - Graceful error states with retry functionality

### Technical Features

- 🎣 **Custom Hooks** - Modular state management with reusable hooks
- 🧩 **Component Architecture** - Clean separation of concerns
- ⚡ **Performance Optimized** - Memoized calculations and efficient re-renders
- 🔒 **Type Safety** - Proper prop validation and data handling

## 🏗️ Project Structure

```
src/
├── components/
│   ├── SearchBar.jsx          # Search and sorting controls
│   ├── UserCard.jsx           # Individual user card component
│   ├── UserDetailModal.jsx    # User profile modal
│   ├── Pagination.jsx         # Pagination controls
│   └── LoadingSkeleton.jsx    # Loading state component
├── hooks/
│   ├── useUsers.js           # User data fetching hook
│   ├── usePagination.js      # Pagination logic hook
│   └── useSearch.js          # Search and sorting hook
├── App.jsx                   # Main application component
├── App.css                   # Enhanced styles
├── main.jsx                  # Application entry point
└── index.css                 # Global styles
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/oreoluwa212/fetch-list-app
   cd fetch-list-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Install additional dependencies**

   ```bash
   npm install lucide-react
   # or
   yarn add lucide-react
   ```

4. **Start the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Usage

### Search and Filter

- Use the search bar to find users by name, email, or company
- Click the sort button to toggle between ascending/descending order
- Select different sort criteria from the dropdown

### User Interaction

- Click "View Details" on any user card to see their full profile
- Navigate through pages using the pagination controls
- View contact information, address, and company details in the modal

### Responsive Experience

- The app adapts to all screen sizes
- Touch-friendly controls on mobile devices
- Keyboard navigation support for accessibility

## 🎨 Customization

### Styling

The app uses a modern glassmorphism design with:

- CSS custom properties for easy theming
- Responsive breakpoints for mobile optimization
- Smooth animations and transitions
- Focus states for accessibility

### API Integration

Currently uses JSONPlaceholder API. To use a different API:

1. Update the fetch URL in `src/hooks/useUsers.js`
2. Modify the data mapping in components if needed
3. Update search fields in `src/hooks/useSearch.js`

## 📦 Build and Deploy

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## 🧪 Key Features Breakdown

### Custom Hooks

- **useUsers**: Manages user data fetching and error states
- **usePagination**: Handles pagination logic and navigation
- **useSearch**: Manages search, filtering, and sorting functionality

### Component Architecture

- **Modular Design**: Each component has a single responsibility
- **Reusable Components**: Components can be easily reused across the app
- **Props Interface**: Clean and predictable component APIs

### Performance Optimizations

- **Memoization**: Search and sort operations are memoized
- **Efficient Rendering**: Only necessary components re-render
- **Pagination**: Reduces DOM nodes for better performance

## 🔧 Technical Stack

- **React 18** - Modern React with hooks and concurrent features
- **Lucide React** - Beautiful, customizable icons
- **Vite** - Fast build tool and development server
- **CSS3** - Modern CSS with custom properties and grid/flexbox
- **JSONPlaceholder API** - Reliable test data source

## 🌟 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for the test API
- [Lucide React](https://lucide.dev/) for the beautiful icons
- [Vite](https://vitejs.dev/) for the excellent developer experience

---

Built with ❤️ and modern React patterns
