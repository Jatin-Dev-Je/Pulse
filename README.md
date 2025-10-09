# Pulse: AI Study Companion

## App Flow (Prototype Walkthrough)

Pulse is a modern, futuristic, and intelligent learning experience designed with a Neo-glassmorphism, minimalist theme featuring vibrant accents and smooth animations. Built with Next.js, Tailwind, Framer Motion, and ShadCN UI.

### User Flow Screens

#### 1. Welcome / Landing Page

**Purpose:** First impression screen designed to immediately convey Pulse's modern, intelligent, and engaging nature.

**Key Elements:**
- Full-screen gradient background
- Subtle pulse animation of the AI orb
- "Learn. Revise. Evolve." headline
- Clear CTAs: "Get Started" and "Continue as Guest"

**Flow Significance:** Entry gate that funnels new users into account creation or a guest experience, capturing intent immediately.

#### 2. Signup / Create Account

**Purpose:** Handles new user onboarding with simplicity and trust.

**Key Elements:**
- Centered glass card maintaining aesthetic while focusing attention
- Form fields for name, email, and password
- Password strength meter with instant feedback
- "Continue with Google" option
- Link to "Log in" for existing users

**Flow Significance:** Secures user identity and seamlessly transitions users into their personalized dashboard with minimal setup friction.

#### 3. Login

**Purpose:** Quick access point for returning users with minimal friction.

**Key Elements:**
- Email and password input fields
- "Forgot password?" recovery option
- "Sign up" link for new users
- Pulse animation on login button while processing

**Flow Significance:** Ensures efficient re-engagement with clear visual feedback and error states.

#### 4. Dashboard (Home)

**Purpose:** User's central command center and personalized hub for daily learning activities.

**Key Elements:**
- Personal greeting
- Stats overview (PDFs Uploaded, Quizzes Attempted, Avg Score, Time Studied) with counting animations
- Quick Actions Row (Upload new PDF, Continue reading last book, Generate quiz)
- Recent Activity section

**Flow Significance:** Orchestrates the entire learning journey, allowing users to branch into content management, continue active learning, or initiate assessment.

#### 5. Source Selector (Library)

**Purpose:** Content management interface for browsing existing materials or introducing new ones.

**Key Elements:**
- Interactive PDF cards with thumbnails and titles
- Search and filter functionality
- View, select, or delete options
- Prominent "Upload new PDF" dashed card

**Flow Significance:** Bridge to content interaction, enabling users to select learning materials or trigger content ingestion.

#### 6. Upload PDF Modal

**Purpose:** Content ingestion pipeline for reliably getting user PDFs into Pulse for AI interaction.

**Key Elements:**
- Large, inviting drag-and-drop zone
- File details display after selection

**Flow Significance:** Initiates the process of making content available for AI-powered features.

## Technical Stack

- **Frontend:** Next.js, TypeScript, Tailwind CSS
- **UI Components:** ShadCN UI
- **Animations:** Framer Motion
- **Design Theme:** Neo-glassmorphism with minimalist approach and vibrant accents

## Development Notes

The current implementation aligns with the described flow and design principles. Any significant design changes should be discussed and approved before implementation to maintain consistency with the vision.