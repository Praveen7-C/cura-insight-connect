# Cura Insight Connect

A modern healthcare application built with React, TypeScript, and Supabase. This application provides a seamless experience for managing healthcare data and connecting patients with healthcare providers.

## Features

- Modern, responsive UI built with shadcn/ui components
- Type-safe development with TypeScript
- Fast development experience with Vite
- Styled with Tailwind CSS
- State management with React Query
- Authentication and database powered by Supabase
- Form handling with React Hook Form
- Accessible UI components from Radix UI

## Tech Stack

- **Frontend**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI + Tailwind CSS)
- **State Management**: React Query
- **Backend**: Supabase
- **Form Handling**: React Hook Form
- **Icons**: Lucide React
- **Type Checking**: TypeScript
- **Linting**: ESLint

## Prerequisites

- Node.js 16.x or later
- npm or yarn package manager
- Supabase account (for backend services)

## Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/cura-insight-connect.git
   cd cura-insight-connect
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn
   # or
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open in browser**
   The application will be available at `http://localhost:5173`

## Building for Production

```bash
npm run build
# or
yarn build
# or
pnpm build
```

This will create a `dist` folder with the production build.

## Deploying to Vercel

1. **Push your code to a GitHub repository**
   
2. **Sign in to Vercel**
   - Go to [Vercel](https://vercel.com/) and sign in with your GitHub account

3. **Import your project**
   - Click on "Add New..." > "Project"
   - Select your GitHub repository
   - Click "Import"

4. **Configure environment variables**
   - In the "Configure Project" step, add the following environment variables:
     - `VITE_SUPABASE_URL`: Your Supabase project URL
     - `VITE_SUPABASE_ANON_KEY`: Your Supabase anon/public key
   - Click "Deploy"

5. **Wait for deployment**
   - Vercel will automatically detect that this is a Vite project and set up the build settings
   - Your app will be deployed and you'll get a URL like `https://your-project.vercel.app`

## Environment Variables

| Variable Name | Description |
|---------------|-------------|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anon/public key |

## Project Structure

```
├── public/             # Static files
├── src/
│   ├── components/     # Reusable UI components
│   ├── lib/            # Utility functions and configurations
│   ├── pages/          # Page components
│   ├── styles/         # Global styles
│   ├── App.tsx         # Main App component
│   └── main.tsx        # Application entry point
├── .env                # Environment variables
├── package.json        # Project dependencies and scripts
├── tsconfig.json       # TypeScript configuration
└── vite.config.ts      # Vite configuration
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

##  Acknowledgments

- [Vite](https://vitejs.dev/)
- [React](https://reactjs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [shadcn/ui](https://ui.shadcn.com/)
- [Supabase](https://supabase.com/)
- [React Query](https://tanstack.com/query/)
- [Radix UI](https://www.radix-ui.com/)
