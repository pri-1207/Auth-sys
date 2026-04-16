Auth-sys: Advanced Multi-Port Authentication SystemA robust authentication system built with a focus on cross-origin session persistence and secure identity management. This repository implements a full-stack solution featuring MongoDB, Google OAuth 2.0, and a flexible JWT-based architecture that supports simultaneous sessions across multiple local or remote ports.📊 Technical ArchitectureFeatureCategoryTechnologyDescriptionDatabaseNoSQLMongoDBOptimized schema for user profiles and session tokens.SSOIdentityGoogle OAuth 2.0Integration via Passport.js / Google Auth Library.AuthenticationStatelessJWTSecure tokens with configurable expiration and rotation.PersistenceSessionDual-Port SupportCORS-configured to share state across distinct ports.API LayerBackendNode.js / ExpressHigh-performance RESTful endpoints.ValidationSecurityJoi / ZodStrict request body and environment variable validation.ProtectionSecurityRate LimitingInbuilt protection against brute-force and DDoS.🚀 Key FeaturesSeamless Google SSO: Authenticate instantly using Google accounts with automatic user provisioning in MongoDB.Simultaneous Multi-Port Sessions: Specialized CORS and Cookie configuration allowing the auth session to remain active and valid even when the application or its microservices are running on different ports (e.g., :3000 and :4000) simultaneously.Dynamic Login Page: A responsive, modern UI for handling both social logins and traditional credential-based entries.JWT Refresh Rotation: Enhanced security using short-lived access tokens and secure refresh tokens to minimize hijack risks.Secure Middleware: Custom interceptors for verifying JWTs and handling cross-origin credential sharing (CORS).Health Monitoring: Dedicated endpoints to check database and authentication service status.📁 Project StructureBashAuth-sys/
├── 📁 config/          # Database & Passport/SSO configuration
├── 📁 controllers/     # Authentication logic & Google callback handlers
├── 📁 middleware/      # JWT verification & CORS dual-port policy
├── 📁 models/          # MongoDB User & Token schemas
├── 📁 public/          # Static assets for the login page
├── 📁 routes/          # Express route definitions
├── 📄 .env.example     # Environment template
└── 📄 server.js        # Main entry point supporting dual-port access
⚙️ Setup & EnvironmentTo run this project, you will need to set up your .env file with the following keys:Code snippet# Database
MONGO_URI=your_mongodb_connection_string

# Google SSO
GOOGLE_CLIENT_ID=your_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/api/auth/google/callback

# JWT Configuration
JWT_SECRET=your_jwt_access_password
JWT_REFRESH_SECRET=your_refresh_token_password

# Dual-Port Configuration
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:4000
PORT=5000
💡 Dual-Port Implementation NoteThe system is engineered to handle authentication requests from two different ports simultaneously. This is achieved through a dynamic CORS whitelist and credentials: true settings.When a user logs in via Port A, the issued JWT (via HttpOnly cookie or header) remains valid for requests coming from Port B, provided both origins are defined in the ALLOWED_ORIGINS environment variable. This is ideal for development environments where the frontend and admin dashboards run on separate local servers.🛠 InstallationClone the Repository:Bashgit clone https://github.com/pri-1207/Auth-sys.git
cd Auth-sys
Install Dependencies:
Bashnpm install
Run Locally:
Bashnpm run dev
