# Block Moon Studio - PRD

## Original Problem Statement
Netflix-Style VOD + Industry Acquisition Platform for Block Moon Studio with:
- Header containing ONLY 3 navigation items: Films, Trailers, Screenplays
- **"Start Free Trial"** button prominently displayed in header
- **Featured Trailer Carousel** showing TOP 3 trailers on home page
- **Modern, engaging, conversion-focused** design to convince prospects
- Social proof elements (stats, testimonials)

## User Choices
- Authentication: JWT-based custom auth
- Video Hosting: Mock/placeholder URLs
- File Storage: Mock file system
- Admin Panel: No (seed with sample data only)
- Theme: Modern dark with rose/pink/purple gradient accents

## User Personas
1. **Viewer** - Film enthusiasts browsing and watching content
2. **Writer** - Screenwriters submitting scripts to marketplace
3. **Producer** - Industry professionals acquiring screenplays

## Core Requirements (Static)
- [x] 3-tab navigation: Films, Trailers, Screenplays
- [x] Dark cinematic theme (#020204 background)
- [x] Netflix-style horizontal carousels
- [x] Hero banners with featured content
- [x] User authentication (JWT)
- [x] Watchlist functionality
- [x] Search across all content
- [x] Screenplay marketplace with filters
- [x] Producer access gating
- [x] Writer submission portal

## What's Been Implemented (Jan 23, 2026)

### Backend (FastAPI)
- User authentication (register, login, JWT tokens)
- Films API (CRUD, featured, categories, similar)
- Trailers API (CRUD, featured, categories)
- Screenplays API (CRUD, submit, inquiries, access control)
- Watchlist management
- Producer access requests
- Search functionality
- Database seeding with sample data

## What's Been Implemented (Jan 23, 2026)

### Backend (FastAPI)
- User authentication (register, login, JWT tokens)
- Films API (CRUD, featured, categories, similar)
- Trailers API (CRUD, featured, categories)
- Screenplays API (CRUD, submit, inquiries, access control)
- Watchlist management
- Producer access requests
- Search functionality
- Database seeding with sample data

### Frontend (React) - V4 VOD-Focused Design
- **Films page**: 
  - LEFT SIDEBAR with genre navigation menu
  - LARGE film grid (2x bigger cards) with poster, title, year, duration, genres
  - Featured trailer carousel at top (3 trailers)
  - Grid layout (not Netflix carousel style)
- **Header**: Clean with Films/Trailers/Screenplays tabs + "Start Free Trial" button
- Trailers page with featured hero + category grids
- Screenplays marketplace with filters
- Auth pages with benefits checklist
- Profile page with watchlist
- Search page with multi-content results

### Design System - Film-Focused VOD
- Dark cinema theme: #020204 background
- Clean white accent colors
- Large film posters as main focus
- Genre sidebar navigation
- Minimal, professional UI

## Prioritized Backlog

### P0 (Critical) - Done
- [x] Core navigation
- [x] Films streaming interface
- [x] User authentication
- [x] Screenplay marketplace

### P1 (High Priority)
- [ ] Real video player integration
- [ ] File upload for screenplays (PDF, treatment)
- [ ] Continue watching feature
- [ ] User preferences/settings

### P2 (Medium Priority)
- [ ] Admin dashboard
- [ ] Analytics/view counts
- [ ] Social sharing
- [ ] Recommendation engine
- [ ] Email notifications

### P3 (Nice to Have)
- [ ] Mobile app
- [ ] Offline viewing
- [ ] Multi-language support
- [ ] Advanced search filters

## Next Tasks
1. Add real video playback integration
2. Implement file upload for screenplays
3. Add "Continue Watching" row
4. Build admin dashboard for content management
5. Add view analytics and trending calculations
