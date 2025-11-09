# Production Setup Guide

This document outlines the recommended setup for running StudyHub in production.

## Database Setup

### MongoDB Atlas (Recommended for Production)

1. **Create Production Cluster**
   - Use M5 or higher tier for production
   - Enable backups (automatic snapshots)
   - Enable encryption at rest
   - Set up VPC peering for enhanced security

2. **Database User**
   \`\`\`
   - Username: studyhub_prod
   - Password: [Strong random password]
   - Permissions: Read/Write on studyhub database
   \`\`\`

3. **Network Access**
   - Whitelist Vercel's IP ranges: `0.0.0.0/0` (for testing), use specific IPs for production
   - Enable IP Access List

4. **Backups**
   - Automatic backups are enabled by default
   - Set backup window to off-peak hours
   - Test restore procedures regularly

## API Keys & Secrets

### OpenAI

- Keep API key secret - never commit to version control
- Monitor usage in OpenAI dashboard
- Set up usage alerts in OpenAI account settings
- Consider rate limiting to prevent excessive costs

### MongoDB Password

- Use strong password (20+ characters with special characters)
- Store securely in Vercel Environment Variables
- Rotate every 90 days for security

## Performance Optimization

1. **Database Indexing**
   \`\`\`javascript
   // Add these indexes in MongoDB Atlas
   db.users.createIndex({ email: 1 })
   db.subjects.createIndex({ userId: 1 })
   db.materials.createIndex({ subjectId: 1 })
   db.summaries.createIndex({ materialId: 1 })
   db.timetables.createIndex({ userId: 1 })
   \`\`\`

2. **Caching**
   - Use Vercel's automatic caching for static assets
   - Consider Redis for session caching (future enhancement)

3. **API Optimization**
   - Enable gzip compression (done by default in Vercel)
   - Use CDN for static files (included with Vercel)

## Monitoring & Logging

1. **Vercel Analytics**
   - Already included in the app
   - Monitor Core Web Vitals
   - Check error rates

2. **Application Monitoring**
   - Monitor MongoDB connection logs
   - Set up alerts for high error rates
   - Monitor API response times

3. **Error Tracking**
   - Consider integrating Sentry for error tracking
   - Set up alerts for critical errors

## Security Best Practices

1. **Environment Variables**
   - Use strong, unique passwords for MongoDB
   - Rotate API keys quarterly
   - Never use development keys in production

2. **CORS & Headers**
   - Configure CORS properly
   - Set security headers (X-Frame-Options, etc.)

3. **Rate Limiting**
   - Implement rate limiting for API endpoints
   - Protect against abuse and bot attacks

4. **Data Protection**
   - Enable encryption at rest in MongoDB
   - Use HTTPS for all communications (automatic with Vercel)
   - Regular security audits

## Scaling Considerations

As your user base grows:

1. **Database Scaling**
   - Monitor database connection usage
   - Consider read replicas for read-heavy workloads
   - Plan for sharding if needed

2. **Backend Scaling**
   - Vercel automatically scales serverless functions
   - Monitor execution time and memory usage
   - Consider migrating to dedicated infrastructure if needed

3. **File Storage**
   - Current solution stores files in MongoDB (base64)
   - For production, consider using cloud storage (AWS S3, Vercel Blob)
   - Would improve performance for large files

## Maintenance Schedule

- **Daily**: Monitor error rates and performance
- **Weekly**: Review database usage and optimize queries
- **Monthly**: Review security logs and access patterns
- **Quarterly**: Rotate API keys and passwords
- **Annually**: Full security audit and penetration testing

## Disaster Recovery

1. **Regular Backups**
   - MongoDB Atlas automatic backups enabled
   - Test restore procedures monthly

2. **Data Migration Plan**
   - Document all database schemas
   - Keep export procedures documented
   - Practice data recovery quarterly

3. **Incident Response**
   - Document incident response procedures
   - Set up on-call rotation
   - Practice disaster recovery drills
