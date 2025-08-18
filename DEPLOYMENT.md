# Deployment Guide for Vercel

## Issues Fixed

✅ **ESLint Errors**: Fixed all TypeScript and JavaScript errors including:
- Unused variables and imports
- `any` types replaced with proper TypeScript types
- Mixed JavaScript/TypeScript inconsistencies
- Missing dependencies in React hooks

✅ **Build Process**: The application now builds successfully without errors

✅ **Configuration**: Added proper Vercel configuration

## Deployment Steps

### 1. Environment Variables
Before deploying to Vercel, make sure to set up these environment variables in your Vercel dashboard:

```
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
DB_NAME=Auth
TOKEN_SECRET=your_jwt_secret_key_here
DOMAIN=https://your-app.vercel.app
```

### 2. Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
npx vercel --prod
```

**Option B: Using Vercel Dashboard**
1. Go to [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Configure environment variables
4. Deploy

### 3. Important Notes

- **Database**: Make sure your MongoDB cluster allows connections from Vercel's IP addresses (0.0.0.0/0 for all IPs)
- **Domain**: Update the `DOMAIN` environment variable to match your deployed URL
- **Email Service**: Currently using Mailtrap for email verification - update credentials in production
- **JWT Secret**: Use a strong, unique JWT secret in production

### 4. Post-Deployment

After deployment:
1. Test user registration flow
2. Test email verification
3. Test password reset functionality
4. Test login/logout flow

## Common Issues & Solutions

**Build Fails on Vercel**: 
- Check that all environment variables are set
- Ensure MongoDB URI is correct and accessible

**Email Not Working**:
- Update email service credentials in `src/helpers/mailer.ts` and `src/helpers/pass-mail.ts`
- Consider using a production email service like SendGrid or AWS SES

**Database Connection Issues**:
- Verify MongoDB Atlas network access settings
- Check connection string format
