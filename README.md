# WhatsApp Automation – Frontend

## 1. Project Overview

WhatsApp Automation is a SaaS platform designed to help businesses manage WhatsApp communication and automate their customer interactions.

The frontend provides an interface for managing administrators, clients, and WhatsApp onboarding. The project structure has been organized into modular and reusable sections to support future backend integration and further development.

## 2. Technology Stack

- React.js – Frontend library
- Vite – Development and build tool
- JavaScript – Programming language
- Tailwind CSS – Styling
- React Router DOM – Application routing
- Lucide React – Icons
- ESLint – Code quality and linting

## 3. Project Folder Structure

```text
whatsapp-meta-frontend/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── components/
│   │   ├── common/
│   │   │   ├── InfoItem.jsx
│   │   │   ├── SectionHeading.jsx
│   │   │   └── StatusBadge.jsx
│   │   │
│   │   └── layout/
│   │       ├── Sidebar.jsx
│   │       └── Topbar.jsx
│   │
│   ├── data/
│   │   ├── clientsData.js
│   │   └── dashboardData.js
│   │
│   ├── features/
│   │   ├── admin/
│   │   │   └── StatCard.jsx
│   │   │
│   │   ├── clients/
│   │   │   ├── ClientDetailsModal.jsx
│   │   │   ├── ClientFilters.jsx
│   │   │   ├── ClientTable.jsx
│   │   │   └── RecentClients.jsx
│   │   │
│   │   └── whatsapp-onboarding/
│   │       └── WhatsAppOnboarding.jsx
│   │
│   ├── pages/
│   │   ├── admin/
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminSettings.jsx
│   │   │
│   │   └── clients/
│   │       ├── AddClient.jsx
│   │       ├── ClientDetails.jsx
│   │       ├── ClientManagement.jsx
│   │       └── EditClient.jsx
│   │
│   ├── routes/
│   │   ├── AppRoutes.jsx
│   │   └── ScrollToTop.jsx
│   │
│   ├── services/
│   │   ├── api/
│   │   │   ├── apiClient.js
│   │   │   └── endpoints.js
│   │   └── clientService.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── eslint.config.js
└── vite.config.js
```

## 4. Main Project Modules

### Admin Module
- Admin login interface.
- Admin dashboard.
- Dashboard statistics.
- Admin settings.

### Client Management Module
- Client management dashboard.
- Add new clients.
- View client details.
- Edit client information.
- Client filtering and listing.
- Client details modal.

### WhatsApp Onboarding Module
- WhatsApp onboarding interface.
- Demo onboarding link functionality.
- Organized structure for future WhatsApp Business API integration.

**Note:** The current onboarding implementation does not perform actual Meta Embedded Signup or connect a real WhatsApp Business Account.

## 5. Code Organization and Reusable Components

The frontend has been reorganized to improve maintainability and make future development easier.

- `components/common/` – Shared and reusable UI components.
- `components/layout/` – Common layout components such as Sidebar and Topbar.
- `features/` – Components grouped according to application modules.
- `pages/` – Application pages organized by functionality.
- `routes/` – Centralized route configuration and navigation behavior.
- `data/` – Existing frontend data structures.
- `services/` – API communication preparation and service logic.

## 6. Routing and Navigation

Application routes are managed centrally through:

`src/routes/AppRoutes.jsx`

The project also includes `ScrollToTop.jsx` to handle page scrolling during navigation.

Navigation between dashboard and client management sections has been organized to provide a consistent user experience.

## 7. API Integration Preparation

The frontend includes a centralized service structure to support future backend connectivity.

### API Client
`src/services/api/apiClient.js`

Provides a common foundation for handling API requests.

### Endpoint Configuration
`src/services/api/endpoints.js`

Provides a centralized location for API endpoint definitions.

### Client Service
`src/services/clientService.js`

Separates client-related service logic from UI components.

### Environment Configuration
`.env.example`

Provides a reference for configuring environment variables.

**Important:** These changes prepare the frontend architecture for backend integration. Actual backend APIs and live database connectivity have not yet been implemented.

## 8. Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/Priyanka-Mandal12/whatsapp-meta-frontend.git
```

### Step 2: Navigate to the Project

```bash
cd whatsapp-meta-frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file using `.env.example` as a reference.

Add the required configuration values when backend integration is introduced.

### Step 5: Start the Development Server

```bash
npm run dev
```

### Step 6: Run ESLint

```bash
npm run lint
```

### Step 7: Create Production Build

```bash
npm run build
```

## 9. Testing and