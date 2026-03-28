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

## What's Been Implemented

### Latest Session (Dec 2025)
- **Splash Page Redesign (Major)**:
  - **New Color Palette**: Replaced gold with Cyber Cyan (#00E5FF) and Deep Violet (#7000FF)
  - **AI Aesthetics**: Neural grid backgrounds, floating AI nodes, glowing icons, tracing beam borders, glassmorphism
  - **New Typography**: Unbounded (headings), Manrope (body), JetBrains Mono (numbers)
  - **AI-themed Icons**: Network, Cpu, Shield, Globe, Brain, CircuitBoard from lucide-react
  - **Premium Effects**: Gradient orbs, scan line animations, 3D tilt cards
  - **All sections redesigned**: Hero, Stats, Film Showcase, Features (Bento grid), Pricing (with animated border), CTA, Footer
- **Sideways Expanding Card Hover Feature** (Films Page):
  - 2-second delay before expansion triggers
  - Cards expand SIDEWAYS (horizontally) to the right by 280px
  - Adjacent cards shift to make room, return to original position on collapse
- **Top 10 Card Alignment Fix**:
  - Fixed cardHeight (330px) with absolute positioned rank numbers
  - 0px variance in height and bottom alignment across all cards

### Previous Sessions
- Figma-style redesign with scroll-triggered animations across all pages
- Full Splash Page with hero, stats, horizontal showcase, features, pricing, CTA
- New company logo and gold color palette integration

### Backend (FastAPI)
- User authentication (register, login, JWT tokens)
- Films API (CRUD, featured, categories, similar)
- Trailers API (CRUD, featured, categories)
- Screenplays API (CRUD, submit, inquiries, access control)
- Watchlist management
- Producer access requests
- Search functionality
- Database seeding with sample data (10 films, 8 trailers, 6 screenplays)

### Frontend (React) - V5 Netflix-Style Layout + Figma-Style Animations
- **Splash Page (Landing)**:
  - Hero section with "CINEMA REIMAGINED" title and email signup
  - Stats section with animated counters (500+ Films, 405,000 Viewers, 50+ Awards, 120+ Countries)
  - Horizontal scroll film showcase with 3D tilt cards
  - Features section ("Why Block Moon")
  - Pricing tiers (Basic $8.99, Premium $15.99, Industry $49.99)
  - CTA section
- **Films page**: 
  - **Large hero section (90vh)** with featured film
  - Hero shows: rating, year, duration, genre, synopsis
  - Play, More Info, and Watchlist buttons on hero
  - **16 category rows** with horizontal scrolling
  - **Expanding card hover effect (NEW)**:
    - Cards scale to 1.35x on hover with spring animation
    - Darkened poster (brightness 0.3) with centered play button
    - Expanded info panel slides in with: title, year, duration, genres, synopsis
    - Play button and Info button in expanded panel
    - Watchlist button appears on hover
    - Rating badge always visible
- **Header**: Clean with Films/Trailers/Screenplays + Search + Sign In + "Start Free Trial"
- **Trailers page**: Featured trailer hero + category sections (Figma-style)
- **Screenplays marketplace**: Filters by genre, format, budget, status (Figma-style)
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
