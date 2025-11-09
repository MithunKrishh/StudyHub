# StudyHub

An AI-powered personalized study platform for students. StudyHub helps you organize study materials, generate personalized study timetables, and get AI-powered summaries of your materials.

## Features

- **Authentication**: Secure user registration and login with bcrypt password hashing
- **Subject Library**: Organize and manage study materials by subject
- **File Upload**: Upload study materials (PDF, TXT, DOC, DOCX, PPTX)
- **AI Summarization**: Get concise, AI-generated summaries of your study materials
- **Timetable Generator**: Create personalized study schedules based on your preferences
- **Modern Dashboard**: Clean, minimal UI with sidebar navigation
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Backend**: Next.js API Routes (Node.js)
- **Database**: MongoDB
- **AI**: Vercel AI SDK with OpenAI
- **UI**: Tailwind CSS v4, shadcn/ui components
- **Authentication**: bcryptjs for password hashing

## Getting Started

### Prerequisites

- Node.js 18+
- MongoDB instance (local or cloud)
- OpenAI API key

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd studyhub
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables (create \`.env.local\`):
\`\`\`env
MONGODB_URI=mongodb://localhost:27017/studyhub
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL=http://localhost:3000
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Deployment

StudyHub is ready to deploy on Vercel! Here are quick deployment steps:

### Prerequisites
- GitHub account and repository
- Vercel account (free tier available)
- MongoDB Atlas account (free tier available)
- OpenAI API key

### Quick Deploy

1. **Prepare MongoDB**:
   - Go to [MongoDB Atlas](https://mongodb.com/cloud/atlas)
   - Create a free M0 cluster
   - Get your connection string from Connect → Drivers → Node.js

2. **Get OpenAI Key**:
   - Visit [OpenAI API Keys](https://platform.openai.com/api-keys)
   - Create and copy your API key

3. **Push to GitHub**:
   \`\`\`bash
   git add .
   git commit -m "Deploy StudyHub"
   git remote add origin https://github.com/YOUR_USERNAME/studyhub.git
   git branch -M main
   git push -u origin main
   \`\`\`

4. **Deploy on Vercel**:
   - Go to [Vercel](https://vercel.com/new)
   - Select your GitHub repository
   - Add environment variables:
     - \`MONGODB_URI\`: Your MongoDB connection string
     - \`OPENAI_API_KEY\`: Your OpenAI API key
   - Click "Deploy"

For detailed deployment guide, see [DEPLOYMENT.md](./DEPLOYMENT.md)

## Usage

1. **Sign Up**: Create a new account with email and password
2. **Create Subjects**: Add subjects you want to study in the Subject Library
3. **Upload Materials**: Upload study materials for each subject
4. **Generate Summaries**: Click on any material to view it and generate an AI summary
5. **Create Timetable**: Go to Timetable page, enter your study preferences, and generate a personalized schedule

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Create new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Subjects
- `GET /api/subjects` - Get all subjects for user
- `POST /api/subjects` - Create new subject

### Materials
- `GET /api/materials` - Get materials for a subject
- `POST /api/materials` - Upload new material
- `GET /api/materials/[id]` - Get specific material
- `DELETE /api/materials/[id]` - Delete material

### Summaries
- `POST /api/summarize` - Generate AI summary
- `GET /api/summaries/[materialId]` - Get summary for material

### Timetables
- `GET /api/timetables` - Get user's timetable
- `POST /api/timetables` - Create new timetable

## Project Structure

\`\`\`
studyhub/
├── app/
│   ├── api/                    # API routes
│   ├── auth/                   # Auth pages (login, signup)
│   ├── dashboard/              # Protected dashboard pages
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Root page
├── components/
│   ├── ui/                     # shadcn/ui components
│   ├── file-upload.tsx         # File upload component
│   ├── protected-route.tsx     # Protected route wrapper
│   ├── sidebar.tsx             # Sidebar navigation
│   ├── summary-viewer.tsx      # Summary display component
│   └── timetable-form.tsx      # Timetable form component
├── lib/
│   ├── auth-context.tsx        # React auth context
│   ├── auth-utils.ts           # Server-side auth utilities
│   └── mongodb.ts              # MongoDB connection and init
├── scripts/                    # Deployment helper scripts
└── package.json
\`\`\`

## Key Features Explained

### AI Summarization
- Uses OpenAI GPT-4o-mini model via Vercel AI SDK
- Automatically summarizes study materials into 200-400 word summaries
- Captures key points and concepts in bullet-point format
- Summaries are stored in database for later reference

### Timetable Generator
- Creates personalized study schedules based on:
  - Number of subjects
  - Desired daily study hours
  - Study time window (start/end times)
  - Break frequency
  - Priority type (balanced, more study, more breaks)
- Distributes study time across subjects evenly
- Generates downloadable schedule

### Security
- Password hashing with bcrypt (10 salt rounds)
- HTTP-only cookies for session management
- Protected API routes with authentication checks
- User data isolation at database level

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `MONGODB_URI` | MongoDB connection string | Yes |
| `OPENAI_API_KEY` | OpenAI API key | Yes |
| `NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL` | Dev redirect URL | No |

## Troubleshooting

**MongoDB Connection Error**
- Verify connection string is correct
- Check MongoDB Atlas IP whitelist

**OpenAI API Error**
- Verify API key is valid
- Check you have remaining API credits

**File Upload Issues**
- Ensure file size is under 10MB
- Supported formats: PDF, TXT, DOC, DOCX, PPTX

## Future Enhancements

- Cloud file storage (Vercel Blob, AWS S3)
- Advanced analytics and study metrics
- Collaboration and study groups
- Mobile app
- Integration with calendar applications
- Spaced repetition algorithm
- Video lecture support

## License

MIT
