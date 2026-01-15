# Portfolio Website

A modern, responsive portfolio website for a Data Analyst and Economic Graduate.

## Features

- **Home Page**: Welcome section with quick links and skills overview
- **About Page**: Personal information, education, and skills
- **Projects Page**: Upload and display project files (Excel, Python, SQL, Word, Tableau)
- **Contact Page**: Email form and WhatsApp button for direct communication
- **CV Page**: Upload and download resume/CV
- **Admin Panel**: Secure admin interface to manage all files (upload/delete)

## Tech Stack

- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **React Icons** - Icon library
- **EmailJS** - Email functionality (optional)

## Getting Started

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Configuration

### Admin Password

The default admin password is `admin123`. To change it, edit the `ADMIN_PASSWORD` constant in `app/admin/page.tsx`.

### Email Configuration

The contact form currently uses a mailto link. To enable EmailJS:

1. Sign up at [EmailJS](https://www.emailjs.com/)
2. Get your Service ID, Template ID, and Public Key
3. Update the email sending logic in `app/contact/page.tsx`

### WhatsApp Number

The WhatsApp number is set to `+254799408319`. To change it, update the number in:
- `app/contact/page.tsx`
- `components/Footer.tsx`

## File Storage

Files are currently stored in the browser's localStorage. For production use, consider:
- Cloud storage (AWS S3, Google Cloud Storage)
- Database storage
- File server

## Responsive Design

The website is fully responsive and works on both desktop and mobile devices.

## Pages

- `/` - Home page
- `/about` - About page
- `/projects` - Projects page with file uploads
- `/contact` - Contact page with email form and WhatsApp
- `/cv` - CV upload and download page
- `/admin` - Admin panel (password protected)

## Build for Production

```bash
npm run build
npm start
```

## License

MIT

