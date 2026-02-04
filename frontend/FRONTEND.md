# Frontend Template Guide

## Component Structure

### Header Component (`header.jsx`)
- **Location**: `src/components/header.jsx`
- **Purpose**: Top navigation bar with home, help, and user icons
- **Icons Used**: FaHome, FaCircleQuestion, FaUser (from react-icons/fa6)
- **Features**:
  - Responsive design
  - Hover effects with purple accent color (#667eea)
  - All icons clickable (ready for functionality)

### SearchBar Component (`searchBar.jsx`)
- **Location**: `src/components/searchBar.jsx`
- **Purpose**: Main search interface for pet services
- **Features**:
  - 6 interactive service buttons
  - Location input field
  - Pet type dropdown (Cão, Gato, Coelho, Pássaro, Outro)
  - Active state management for selected service
  - Search functionality (currently logs to console)
  - Fully responsive (mobile, tablet, desktop)

### Home Page (`home.jsx`)
- **Location**: `src/pages/home.jsx`
- **Purpose**: Landing page combining Header and SearchBar
- **Features**:
  - Hero section with gradient background
  - Welcome message in Portuguese

## Styling

### Color Scheme
- **Primary**: #667eea (Purple)
- **Secondary**: #764ba2 (Dark Purple)
- **Background**: #f9f9f9, #f5f5f5
- **Border**: #e0e0e0
- **Text**: #333 (dark), #999 (light)

### Responsive Breakpoints
- Desktop: 1024px+
- Tablet: 768px - 1023px
- Mobile: 480px - 767px
- Small Mobile: < 480px

## Portuguese Text Dictionary

| Portuguese | English |
|-----------|---------|
| Passeio de Cão | Dog Walking |
| Hospedagem | House Sitting |
| Creche de Cão | Pet Daycare |
| Grooming | Pet Grooming |
| Táxi de Cão | Pet Taxi |
| Pensão de Cão | Pet Boarding |
| Procurar | Search |
| Perto de mim em | Near me in |
| Tipo de Animal | Pet Type |
| Bem-vindo | Welcome |
| Página Inicial | Home Page |
| Ajuda | Help |
| Perfil | Profile |

## Usage

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm start
   ```

3. **Access the app**:
   - Open `http://localhost:3000` in your browser

## File Structure
```
src/
├── components/
│   ├── header.jsx
│   ├── header.css
│   ├── searchBar.jsx
│   └── searchBar.css
├── pages/
│   ├── home.jsx
│   └── home.css
├── App.jsx
├── App.css
├── index.jsx
└── index.css
public/
└── index.html
```

## Next Steps

1. **Search Functionality**: Implement search handler to navigate to services page
2. **Services Page**: Create page to display search results
3. **Authentication**: Add login/register functionality
4. **Backend Integration**: Connect search to backend API
5. **Additional Pages**: Add profile, bookings, and booking pages
