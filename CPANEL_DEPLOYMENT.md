# cPanel Deployment Guide for 10cls Website

## Prerequisites
- cPanel hosting account with File Manager access
- Node.js 20+ installed on your local machine
- Git (optional, for version control)

## Step 1: Build the Production Version

On your local machine:

```bash
# Install dependencies (if not already installed)
npm install

# Build the production version
npm run build
```

This creates an optimized build in the `dist/` directory.

## Step 2: Prepare Files for Upload

The build process creates:
- `dist/public/` - Contains all static files (HTML, CSS, JS, assets)
- `dist/server/` - Backend files (not needed for static deployment)

For cPanel static deployment, you only need the contents of `dist/public/`.

## Step 3: Upload to cPanel

### Option A: Using File Manager (Recommended for beginners)

1. **Log in to cPanel**
   - Navigate to your hosting control panel
   - Find and click on "File Manager"

2. **Navigate to public_html**
   - In File Manager, open the `public_html` directory
   - This is your website's root directory

3. **Clear existing files (if any)**
   - Select all files in public_html (optional, for fresh install)
   - Click "Delete" if you want a clean installation

4. **Upload files**
   - Click "Upload" button in File Manager
   - Select all files from your local `dist/public/` folder
   - Upload them to `public_html`

5. **Upload .htaccess file**
   - Ensure the `.htaccess` file from `public/.htaccess` is uploaded to `public_html`
   - This file handles routing for the single-page application
   - Make sure "Show Hidden Files" is enabled in File Manager to see it

### Option B: Using FTP Client (FileZilla, Cyberduck, etc.)

1. **Get FTP credentials from cPanel**
   - In cPanel, go to "FTP Accounts"
   - Create or use existing FTP account
   - Note: host, username, password, port

2. **Connect via FTP client**
   - Open your FTP client
   - Enter host, username, password
   - Connect to your server

3. **Upload files**
   - Navigate to `public_html` on remote server
   - Upload all contents from `dist/public/` to `public_html`
   - Ensure `.htaccess` file is included

## Step 4: Configure .htaccess

Ensure your `.htaccess` file in `public_html` contains:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>

# Enable GZIP compression
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html text/plain text/xml text/css text/javascript application/javascript application/json
</IfModule>

# Browser caching
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType image/jpg "access plus 1 year"
  ExpiresByType image/jpeg "access plus 1 year"
  ExpiresByType image/gif "access plus 1 year"
  ExpiresByType image/png "access plus 1 year"
  ExpiresByType image/svg+xml "access plus 1 year"
  ExpiresByType text/css "access plus 1 month"
  ExpiresByType application/pdf "access plus 1 month"
  ExpiresByType application/javascript "access plus 1 month"
  ExpiresByType application/x-javascript "access plus 1 month"
  ExpiresByType application/x-shockwave-flash "access plus 1 month"
  ExpiresByType image/x-icon "access plus 1 year"
  ExpiresDefault "access plus 2 days"
</IfModule>
```

## Step 5: Set File Permissions

1. **Check permissions in cPanel File Manager**
   - Files should be: 644 (rw-r--r--)
   - Directories should be: 755 (rwxr-xr-x)
   - `.htaccess` should be: 644

2. **Fix permissions if needed**
   - Select files/folders
   - Click "Permissions" or "Change Permissions"
   - Set appropriate values

## Step 6: Test Your Website

1. **Visit your domain**
   - Open browser and go to: `https://yourdomain.com`
   - Or: `http://yourdomain.com`

2. **Test navigation**
   - Click navigation links
   - Scroll through all sections
   - Test the contact form
   - Verify all animations work

3. **Test on mobile**
   - Open site on mobile device
   - Check responsive design
   - Test touch interactions

## Step 7: SSL Certificate (HTTPS)

1. **In cPanel, go to SSL/TLS Status**
2. **Enable AutoSSL or install Let's Encrypt**
3. **Force HTTPS redirect** by adding to `.htaccess`:

```apache
# Force HTTPS
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

## Troubleshooting

### Issue: Blank page or 404 errors

**Solution:**
- Verify `.htaccess` file exists in `public_html`
- Check that mod_rewrite is enabled on server
- Ensure file paths are correct
- Check browser console for errors

### Issue: CSS/JS not loading

**Solution:**
- Clear browser cache
- Check file paths in HTML
- Verify all files uploaded correctly
- Check file permissions (644 for files)

### Issue: Contact form not working

**Solution:**
- This is a static deployment - contact form needs backend
- Consider using FormSpree, Netlify Forms, or similar service
- Or deploy backend separately

### Issue: Images not displaying

**Solution:**
- Verify images uploaded to correct directory
- Check file names and paths
- Ensure proper permissions
- Clear browser cache

## Static Deployment Limitations

⚠️ **Important**: This deployment is for the **frontend only**. The contact form requires a backend server to work.

### Options for Full Functionality:

1. **Use a form service** (Recommended for static hosting):
   - FormSpree (free tier available)
   - Netlify Forms
   - FormSubmit
   - Basin
   - Web3Forms

2. **Deploy backend separately**:
   - Use Vercel/Netlify for backend
   - Use serverless functions
   - Deploy to VPS with Node.js

3. **Upgrade cPanel**:
   - Use Node.js app deployment (if available)
   - Deploy full-stack application

## Updating Your Website

When you make changes:

1. Make changes in your local code
2. Run `npm run build`
3. Upload new files from `dist/public/` to `public_html`
4. Clear browser cache to see changes

## Performance Optimization

### Already included:
- ✅ GZIP compression (in .htaccess)
- ✅ Browser caching (in .htaccess)
- ✅ Minified JS/CSS (from Vite build)
- ✅ Optimized images

### Additional tips:
- Consider using a CDN (Cloudflare)
- Enable Brotli compression if available
- Use WebP images for better compression

## Domain Configuration

If using a custom domain:

1. **Update DNS records**:
   - Point A record to server IP
   - Point CNAME for www to main domain

2. **Update cPanel settings**:
   - Add domain in "Addon Domains" or "Primary Domain"
   - Ensure it points to correct directory

## Backup

Always keep backups:

1. **Download backup from cPanel**:
   - Use "Backup Wizard" in cPanel
   - Download full backup or just home directory

2. **Keep local copy**:
   - Maintain your source code locally
   - Use Git for version control

## Support

For cPanel-specific issues:
- Contact your hosting provider's support
- Check cPanel documentation
- Verify server requirements

For website code issues:
- Check browser console for errors
- Review build logs
- Test locally first with `npm run build && npm run preview`
