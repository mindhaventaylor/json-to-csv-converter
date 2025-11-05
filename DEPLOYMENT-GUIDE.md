# Deployment Guide for JSON to CSV Converter

## Application Overview
**Type**: Next.js 14 Application with API Routes  
**Build System**: Production build (.next directory)  
**Port**: 3000 (default)  
**Node Version**: 18+ required

## Deployment Options

### Option 1: Vercel (Recommended)
Vercel is the creators of Next.js and provides optimal hosting.

**Steps:**
1. Push code to GitHub repository
2. Connect repository to Vercel
3. Vercel will automatically detect Next.js and configure build
4. Deploy with one click

**Environment Variables:** None required

**Deployment Command:**
```bash
vercel --prod
```

### Option 2: Netlify
Netlify supports Next.js with their Essential Next.js plugin.

**Steps:**
1. Connect GitHub repository to Netlify
2. Build command: `pnpm build`
3. Publish directory: `.next`
4. Enable "Essential Next.js" plugin
5. Deploy

### Option 3: Node.js Server (VPS/Cloud)
For self-hosted deployments on any Node.js server.

**Requirements:**
- Node.js 18+
- pnpm or npm

**Deployment Steps:**
```bash
# 1. Install dependencies
pnpm install

# 2. Build the application
pnpm build

# 3. Start production server
pnpm start

# Or use PM2 for process management
pm2 start "pnpm start" --name json-csv-converter
```

**With PM2 (Process Manager):**
```bash
# Install PM2 globally
npm install -g pm2

# Start with PM2
pm2 start ecosystem.config.js

# Save PM2 configuration
pm2 save

# Enable PM2 startup on reboot
pm2 startup
```

### Option 4: Docker Deployment

**Dockerfile:**
```dockerfile
FROM node:18-alpine

WORKDIR /app

# Install pnpm
RUN npm install -g pnpm

# Copy package files
COPY package.json pnpm-lock.yaml ./

# Install dependencies
RUN pnpm install --frozen-lockfile

# Copy application files
COPY . .

# Build application
RUN pnpm build

# Expose port
EXPOSE 3000

# Start application
CMD ["pnpm", "start"]
```

**Build and Run:**
```bash
docker build -t json-csv-converter .
docker run -p 3000:3000 json-csv-converter
```

## Important Notes

### Static Export NOT Supported
This application **cannot be exported** as a static site because it uses:
- API Routes (`/api/convert`, `/api/upload`, `/api/download`, `/api/fetch-url`)
- Dynamic server-side functionality
- File system operations

### Required Files for Deployment
Ensure these files/directories are included:
- `.next/` (build output)
- `public/` (static assets)
- `node_modules/` (dependencies)
- `package.json`
- `next.config.js`

### Environment Configuration
No special environment variables are required. The application uses:
- Port 3000 (can be changed with `PORT` environment variable)
- File system for temporary CSV storage (`data/` directory)

### Performance Optimization
The production build includes:
- Minified JavaScript and CSS
- Optimized images
- Font optimization (Inter, Poppins)
- Code splitting
- Static page generation where possible

## Post-Deployment Verification

After deployment, verify:
1. Homepage loads with premium design
2. Theme toggle works (light/dark mode)
3. All Lucide icons render (no emojis)
4. Gradient backgrounds visible
5. JSON to CSV conversion functional
6. File upload works
7. CSV download works
8. Animations smooth (Framer Motion)

##Test URLs
- Homepage: `https://your-domain.com/`
- Health check: `https://your-domain.com/api/health` (if implemented)

## Troubleshooting

### Build Fails
- Ensure Node.js 18+ is installed
- Run `pnpm install` to install all dependencies
- Check for TypeScript errors: `pnpm build`

### API Routes Not Working
- Verify the deployment platform supports Next.js API routes
- Check server logs for errors
- Ensure `pages/api` or `app/api` routes are included in deployment

### Static Assets Missing
- Ensure `public/` directory is deployed
- Check Next.js asset prefix configuration

### Theme Not Persisting
- Check browser localStorage is enabled
- Verify `next-themes` is properly installed

## Production Checklist

- [ ] All dependencies installed
- [ ] Production build successful
- [ ] Environment variables configured (if any)
- [ ] Database connections tested (N/A for this app)
- [ ] API routes functional
- [ ] File uploads working
- [ ] CSV downloads working
- [ ] Theme switching works
- [ ] Responsive design verified
- [ ] Performance optimized
- [ ] Error handling tested
- [ ] Security headers configured

## Support

For deployment issues:
1. Check Next.js deployment documentation: https://nextjs.org/docs/deployment
2. Review platform-specific guides (Vercel, Netlify, etc.)
3. Verify Node.js version compatibility
4. Check server logs for detailed error messages

---

**Recommended Platform**: Vercel (zero-configuration deployment for Next.js)
**Alternative**: Netlify, Railway, Render, or any Node.js hosting provider
