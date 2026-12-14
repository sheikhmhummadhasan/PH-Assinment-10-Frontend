TicketBari -- Online Ticket Booking Platform
A MERN-stack online ticket booking platform for browsing and booking
bus, train, launch, and flight tickets. The frontend is built with
Next.js, while the backend provides APIs and MongoDB data storage.
Project status: This README documents the features and
architecture discussed during development. Before publishing, verify
that every listed feature is implemented and working in the current
codebase, and update the live URL and repository links.

Table of Contents
- Project Overview
- Main Features
- User Roles
- Technology Stack
- Project Structure
- Environment Variables
- Installation
- Authentication
- Ticket and Booking Workflow
- Dashboards
- Payment
- Design System
- Security and Validation
- Available Scripts
- Future Improvements
Project Overview
TicketBari helps customers discover available transportation tickets and
submit booking requests from one platform. Vendors can manage their
ticket listings, while administrators oversee users, vendors, tickets,
and advertisements.

The platform is designed around three roles:
1. User -- searches for tickets and manages bookings.
2. Vendor -- creates and manages ticket listings and reviews
   booking activity.
3. Admin -- manages platform users, vendors, ticket approvals, and
   advertised tickets.
Main Features
Public Website
- Responsive landing page.
- Hero/banner slider.
- Advertisement section showing up to six approved and advertised
  tickets.
- Latest ticket section.
- All Tickets page showing approved tickets.
- Ticket details page.
- Shared website footer.
- Navigation links for Home, All Tickets, Contact Us, and About.
Authentication and Accounts
- Email and password authentication using Better Auth.
- Google sign-in/sign-up support.
- Role-based account types: User and Vendor.
- Additional user profile fields, including account type and account
  status.
- User profile image support through ImageBB.
- Profile menu showing the user's image or initials, name, role, and
  dashboard link.
- Admin role support through the Better Auth Admin Plugin.
Ticket Management
Ticket listings can contain:
- Ticket title and image.
- Origin and destination.
- Transport type.
- Ticket price and available quantity.
- Perks or facilities.
- Departure date and time.
- Approval status.
- Advertisement status.
Supported transport categories include:
- Bus
- Train
- Launch
- Flight
Booking Management
- Users can view ticket details before booking.
- Booking form supports the requested ticket quantity.
- Booking requests can have a pending status.
- Booking validation should prevent requests for unavailable tickets,
  invalid quantities, or past departures.
- Ticket availability is updated when a booking is
  confirmed/processed, using a quantity-safe database update.
- Users can review their booking/transaction records.
- Vendors can review booking activity for their tickets.
Admin Management
The admin dashboard is intended to provide:
- Overview statistics for users, vendors, tickets, and advertised
  tickets.
- User management.
- Vendor management.
- Ticket management.
- Ticket approval and rejection.
- Advertisement management.
- Platform settings.
Admin ticket actions include approving or rejecting submitted tickets.
Advertisement management uses the isAdvertised field and displays
approved tickets selected for promotion.
User Dashboard
The user dashboard includes:
- Overview.
- Profile management.
- Booking/transaction history.
- Booking status information.
- Account settings.
Vendor Dashboard
The vendor dashboard includes:
- Overview and activity summary.
- Vendor profile.
- Ticket management.
- Booking/transaction overview.
- Settings.
- Email/password account-setting interface, subject to the
  authentication provider's supported update flow.
User Roles
  Role                                Main permissions
  User                                Browse approved tickets, view
ticket details, submit bookings,
and view personal transactions

  Vendor                              Manage own ticket listings and
review related booking activity
Admin                               Manage users and vendors,
approve/reject tickets, manage
advertisements, and oversee the
platform
Access to protected routes and APIs should be checked on the server.
Hiding a dashboard link in the frontend is not sufficient authorization.
Technology Stack
Frontend
- Next.js (App Router)
- React
- Tailwind CSS
- React Icons / Lucide icons
- next-themes for light and dark theme support
Backend and Database
- Node.js
- Express.js
- MongoDB
- MongoDB Node.js Driver
- REST API endpoints
Authentication and Integrations
- Better Auth
- Better Auth MongoDB Adapter
- Better Auth Admin Plugin
- Google OAuth
- ImageBB for profile/ticket image hosting
- Stripe for payment integration
Confirm the exact package versions in package.json before
documenting or deploying a specific version.

Project Overview---
- User, Vendor ও Admin Features
- Better Auth ও Google Login
- Ticket Management
- Booking & Transaction System
- Admin Dashboard
- User Dashboard
- Vendor Dashboard
- Stripe Payment
- MongoDB Database
- ImageBB Integration
- Light & Dark Theme
- Color Palette
- Environment Variables
- Installation Guide
- Project Structure
- Security & Validation