# Block Moon Studio - PRD

## Original Problem Statement
Netflix-Style VOD + Industry Acquisition Platform for Block Moon Studio with:
- Header containing ONLY 3 navigation items: Films, Trailers, Screenplays
- **"Start Free Trial"** button prominently displayed in header
- **Netflix-style category rows** with horizontal scrolling carousels
- **Large hero section (2/3 screen)** with featured film
- **Modern, cinematic** design for VOD streaming

## User Choices
- Authentication: JWT-based custom auth
- Video Hosting: Mock/placeholder URLs
- File Storage: Mock file system
- Admin Panel: No (seed with sample data only)
- Theme: Dark cinematic theme

## User Personas
1. **Viewer** - Film enthusiasts browsing and watching content
2. **Writer** - Screenwriters submitting scripts to marketplace
3. **Producer** - Industry professionals acquiring screenplays

## Core Requirements (Static)
- [x] 3-tab navigation: Films, Trailers, Screenplays
- [x] Dark cinematic theme (#020204 background)
- [x] Netflix-style horizontal carousels by category
- [x] Large hero section (66vh) with featured content
- [x] User authentication (JWT)
- [x] Watchlist functionality
- [x] Search across all content
- [x] Screenplay marketplace with filters
- [x] Producer access gating
- [x] Writer submission portal

## What's Been Implemented (Dec 2025)

### Backend (FastAPI)
- User authentication (register, login, JWT tokens)
- Films API (CRUD, featured, categories, similar)
- Trailers API (CRUD, featured, categories)
- Screenplays API (CRUD, submit, inquiries, access control)
- Watchlist management
- Producer access requests
- Search functionality
- Database seeding with sample data (10 films, 8 trailers, 6 screenplays)

### Frontend (React) - V5 Netflix-Style Layout
- **Films page**: 
  - **Large hero section (66vh = 2/3 screen)** with featured film
  - Hero shows: rating, year, duration, genre, synopsis
  - Play, More Info, and Watchlist buttons on hero
  - **10 category rows** with horizontal scrolling:
    1. What's New
    2. Top 10 This Week (with rank numbers 1-10)
    3. Action Movies
    4. Drama
    5. Sci-Fi Collection
    6. Award Winners
    7. Thriller
    8. International Cinema
    9. Comedy
    10. Independent Picks
  - Film cards show rating badges (star + value)
  - Hover effects with play button overlay
- **Header**: Clean with Films/Trailers/Screenplays + Search + Sign In + "Start Free Trial"
- **Trailers page**: Featured trailer hero + category sections
- **Screenplays marketplace**: Filters by genre, format, budget, status
- **Auth pages**: Sign in/Register with benefits
- **Profile page**: User info + watchlist
- **Search page**: Multi-content results (films, trailers, screenplays)

### Design System
- Dark cinema theme: #020204 background
- White accent colors for buttons and text
- Netflix-style horizontal carousels
- Large hero banners (66vh)
- Rating badges (yellow star)
- Smooth hover animations
- Mobile responsive with hamburger menu

## Prioritized Backlog

### P0 (Critical) - Done
- [x] Core navigation
- [x] Films streaming interface with category rows
- [x] User authentication
- [x] Screenplay marketplace

### P1 (High Priority)
- [ ] Real video player integration
- [ ] File upload for screenplays (PDF, treatment)
- [ ] Continue watching feature
- [ ] User preferences/settings
- [ ] Watchlist feature frontend implementation

### P2 (Medium Priority)
- [ ] Producer Tools dashboard
- [ ] Writer Tools (submission portal)
- [ ] Admin dashboard
- [ ] Analytics/view counts
- [ ] Social sharing
- [ ] Recommendation engine

### P3 (Nice to Have)
- [ ] Mobile app
- [ ] Offline viewing
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Email notifications

## Next Tasks
1. Implement Watchlist feature frontend (backend exists)
2. Implement Producer Tools (inquiry form, saved screenplays dashboard)
3. Implement Writer Tools (screenplay submission portal with file upload)
4. Add "Continue Watching" row
5. Add real video playback integration
