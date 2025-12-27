# Migration Tasks Checklist

## Phase 1: Project Initialization & Setup
- [x] **Initialize Git Repository**
    - `git init`
    - Create `.gitignore` (node_modules, .env, dist, build).
- [x] **Setup Folder Structure**
    - Create `client` directory (React Vite).
    - Create `server` directory.
- [x] **Install Core Dependencies**
    - **Server**: `express`, `mongoose`, `dotenv`, `cors`, `nodemon` (dev).
    - **Client**: `react`, `react-dom`, `react-router-dom`, `@vitejs/plugin-react`.

## Phase 2: Backend Architecture & Database
- [ ] **Database Connection**
    - Set up MongoDB connection in `server/config/db.js`.
- [ ] **Define Data Models (Mongoose Schemas)**
    - **Property Model**: `title`, `slug` (for URL), `price`, `location`, `description`, `amenities`, `images` (array of URLs), `type` (2BHK, 3BHK, etc.), `status` (Ready to Move, Under Construction).
    - **Blog Model**: `title`, `slug`, `content`, `author`, `date`, `tags`.
    - **Inquiry Model**: `name`, `email`, `phone`, `message`, `propertyId` (optional).
- [ ] **Create API Endpoints**
    - `GET /api/properties`: List all properties (with pagination/filtering).
    - `GET /api/properties/:slug`: Get single property details.
    - `POST /api/inquiries`: Handle contact form submissions.

## Phase 3: Data Migration (Crucial)
*Since the current site uses individual HTML files for each property, we must extract this data to populate the database.*
- [ ] **Create Migration Script**
    - Create a script in `server/utils/migrate.js`.
    - Use `fs` to read the `moneytreerealty.com` directory.
    - Use `cheerio` to parse each HTML file.
    - Extract relevant data (Title from `<h1>`, Description from specific `<div>` classes, Images from `<img>` tags).
    - Map the extracted data to the Mongoose `Property` model.
- [ ] **Run Migration**
    - Execute the script to seed the MongoDB database with the existing property data.

## Phase 4: Frontend Development (React)
- [x] **Asset Migration**
    - Move `assets/img`, `assets/css`, `assets/js` (if needed) to `client/public/assets`.
    - **Fixed**: Removed corrupt HTML files from `assets/css` and `assets/js` that were masking as CSS/JS.
    - **Fixed**: Removed conflicting default Vite `style.css`.
    - **Fixed**: Added CDNs for Bootstrap, FontAwesome, Animate.css, Slick, Magnific Popup.
- [x] **Create Layout Components**
    - **Navbar**: Converted `Header.jsx`.
    - **Footer**: Converted `Footer.jsx` (Fixed build issues).
- [x] **Create Page Components**
    - **Home Page**: Created `Home.jsx` with `Hero` and `PropertyCard`.
    - **Property Listing Page**: Created `PropertyListing.jsx`.
    - **Property Details Page**: Created `PropertyDetails.jsx`.
    - **Static Pages**: Created `About.jsx`, `Contact.jsx`, `CSR.jsx`, `Career.jsx`, `Media.jsx`, `Terms.jsx`, `Privacy.jsx`.
- [ ] **Integrate Functionality**
    - Connect Contact Forms to the `POST /api/inquiries` endpoint.
    - Implement Search/Filter functionality on the properties page.

## Phase 5: Optimization & Deployment
- [ ] **SEO Strategy**
    - Implement `react-helmet-async` to manage `<head>` tags (Title, Meta Description) dynamically for each property.
- [ ] **Performance**
    - Optimize images.
    - Implement lazy loading for routes and images.
- [ ] **Deployment**
    - Build React app (`npm run build`).
    - Serve static build files from the Express server OR deploy separately.
