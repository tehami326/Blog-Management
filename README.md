# Blog Management Application

A modern, responsive blog management application built with React, TypeScript, and Tailwind CSS. This application allows users to create, edit, delete, and view blog posts with a clean and intuitive interface.

## Features

### Core Functionality
- **Create Blog Posts**: Add new blog articles with title, description, image URL, and date
- **Edit Blog Posts**: Modify existing blog entries
- **Delete Blog Posts**: Remove unwanted blog posts
- **View Blog Posts**: Browse all published articles in a card layout

### Additional Features
- **People to Follow**: Sidebar widget showing suggested users with follow/following status
- **Trending Topics**: Display today's top trending articles with authors
- **Topic Tags**: Browse popular topics like Technology, Design, Crypto, NFT, and more
- **Search Functionality**: Search bar in navigation for finding content
- **Modal Interface**: Clean modal dialogs for creating and editing blog posts
- **Responsive Design**: Modern UI with hover effects and transitions

## Tech Stack

- **React 18+** - UI library
- **TypeScript** - Type safety and better developer experience
- **Tailwind CSS** - Utility-first CSS framework
- **React Context API** - State management for blogs
- **React Icons** - Icon library (Font Awesome icons)
- **Vite** - Build tool and development server

## Project Structure

```
src/
├── components/
│   ├── ArticleCard.tsx      # Individual blog post card
│   ├── ArticleList.tsx      # List of all blog posts
│   ├── BlogForm.tsx         # Form for creating/editing blogs
│   ├── Modal.tsx            # Modal component wrapper
│   ├── Navigation.tsx       # Top navigation bar
│   ├── PeopleToFollow.tsx   # People suggestions widget
│   ├── TopicsList.tsx       # Topics tags widget
│   ├── TrendsList.tsx       # Trending articles widget
│   ├── UserCard.tsx         # Individual user card
│   └── types.ts             # TypeScript type definitions
├── shared/
│   ├── BlogContext.tsx      # Context API for blog state
│   └── App.tsx              # Main application component
└── index.css                # Global styles
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd blog-management-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

## Usage

### Adding a New Blog Post
1. Click the "Add New Blog" button
2. Fill in the form with:
   - Title
   - Description
   - Image URL
   - Date
3. Click "Add" to create the blog post

### Editing a Blog Post
1. Click the edit icon (pencil) on any blog card
2. Modify the fields in the modal
3. Click "Update" to save changes

### Deleting a Blog Post
1. Click the delete icon (trash) on any blog card
2. The blog post will be removed immediately

## Component Overview

### BlogContext
Central state management using React Context API that provides:
- `blogs`: Array of all blog posts
- `addBlog()`: Function to add a new blog
- `updateBlog()`: Function to update an existing blog
- `deleteBlog()`: Function to delete a blog

### BlogForm
Reusable form component that handles both creating and editing blogs. Uses controlled components for form inputs and validates data before submission.

### ArticleCard
Displays individual blog posts with:
- Blog image
- Title and description
- Publication date
- Action buttons (bookmark, edit, delete)

### Modal
Overlay component that provides a centered modal dialog with a semi-transparent background for better UX.

## Data Structure

```typescript
interface Blog {
  id: number;
  title: string;
  description: string;
  image: string;
  time: string;
}
```

## Styling

The application uses Tailwind CSS for styling with:
- Custom color schemes
- Hover effects and transitions
- Shadow effects for depth
- Responsive layouts
- Focus states for accessibility

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- Add image upload functionality
- Implement user authentication
- Add categories and tags for blogs
- Implement search functionality
- Add pagination for blog list
- Save data to backend/database
- Add rich text editor for blog content
- Implement bookmarking feature
- Add social sharing options

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is open source and available under the MIT License.

## Contact

For questions or feedback, please open an issue in the repository.

---

Built with ❤️ using React and TypeScript