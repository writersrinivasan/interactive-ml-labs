# Production Deployment Guide

## Quick Commands Reference

### Development Setup
```bash
# Start development environment
docker-compose up -d

# View logs
docker-compose logs -f api frontend

# Run with development tools
docker-compose --profile dev-tools up -d

# Stop services
docker-compose down
```

### Production Deployment
```bash
# Build for production
docker-compose -f docker-compose.yml --profile production up -d

# Deploy with storage service
docker-compose -f docker-compose.yml --profile production --profile storage up -d
```

### Database Management
```bash
# Backup database
docker exec mllabs_mongo mongodump --out /backup --db mllabs

# Restore database
docker exec -i mllabs_mongo mongorestore /backup
```

## Environment Configurations

### Development (.env.development)
```bash
NODE_ENV=development
MONGODB_URI=mongodb://admin:password123@localhost:27017/mllabs_dev?authSource=admin
JWT_SECRET=dev_jwt_secret_change_in_production
JWT_REFRESH_SECRET=dev_refresh_secret_change_in_production
CORS_ORIGIN=http://localhost:3000
UPLOAD_DIR=./uploads
MAX_FILE_SIZE=10485760
EMAIL_SERVICE=console
```

### Production (.env.production)
```bash
NODE_ENV=production
MONGODB_URI=mongodb://username:password@cluster.mongodb.net/mllabs?retryWrites=true&w=majority
REDIS_URL=redis://redis-cluster:6379
JWT_SECRET=super_secure_jwt_secret_256_bits_minimum
JWT_REFRESH_SECRET=super_secure_refresh_secret_256_bits
CORS_ORIGIN=https://yourdomain.com
UPLOAD_DIR=/var/uploads
MAX_FILE_SIZE=52428800
EMAIL_SERVICE=sendgrid
SENDGRID_API_KEY=your_sendgrid_api_key
AWS_ACCESS_KEY_ID=your_aws_key
AWS_SECRET_ACCESS_KEY=your_aws_secret
AWS_S3_BUCKET=mllabs-uploads
CDN_URL=https://cdn.yourdomain.com
```

## Deployment Platforms

### Vercel (Frontend)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy frontend
cd frontend
vercel --prod

# Environment variables in Vercel dashboard:
REACT_APP_API_URL=https://your-api.herokuapp.com/api
REACT_APP_FILE_UPLOAD_LIMIT=52428800
```

### Railway (Backend)
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway link
railway up

# Add environment variables in Railway dashboard
```

### Heroku (Alternative Backend)
```bash
# Install Heroku CLI
npm install -g heroku

# Create and deploy
cd backend
heroku create mllabs-api
git push heroku main

# Set environment variables
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
```

### DigitalOcean Droplet (Full Stack)
```bash
# SSH into droplet
ssh root@your_droplet_ip

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# Clone and deploy
git clone https://github.com/yourusername/mllabs.git
cd mllabs
docker-compose --profile production up -d

# Setup nginx with SSL
certbot --nginx -d yourdomain.com
```

## Monitoring & Logging

### Health Checks
```bash
# API health check
curl -f http://localhost:5000/health

# Database connection check
docker exec mllabs_mongo mongo --eval "db.adminCommand('ismaster')"

# Redis check
docker exec mllabs_redis redis-cli ping
```

### Log Management
```bash
# View application logs
docker-compose logs -f --tail=100 api

# View database logs
docker-compose logs mongodb

# Export logs for analysis
docker-compose logs --no-color > application.log
```

## Performance Optimization

### Database Indexes
```javascript
// Run in MongoDB shell
use mllabs;

// Create indexes for better performance
db.users.createIndex({ email: 1 });
db.courses.createIndex({ instructorId: 1, status: 1 });
db.progress.createIndex({ userId: 1, courseId: 1 });
db.quizsubmissions.createIndex({ userId: 1, quizId: 1, submittedAt: -1 });
```

### CDN Setup (AWS CloudFront)
```bash
# Configure CloudFront for static assets
aws cloudfront create-distribution \
  --distribution-config file://cloudfront-config.json
```

### Redis Caching
```javascript
// Cache frequently accessed data
await redis.setex(`course:${courseId}`, 3600, JSON.stringify(courseData));
await redis.setex(`user:${userId}`, 1800, JSON.stringify(userData));
```

## Security Checklist

### SSL/HTTPS Setup
```bash
# Using Let's Encrypt with Nginx
certbot --nginx -d yourdomain.com -d api.yourdomain.com

# Verify SSL certificate
openssl s_client -connect yourdomain.com:443 -servername yourdomain.com
```

### Database Security
```bash
# Enable MongoDB authentication
docker exec -it mllabs_mongo mongo admin
db.createUser({
  user: "dbAdmin",
  pwd: "securePassword123",
  roles: ["userAdminAnyDatabase", "dbAdminAnyDatabase"]
});
```

### Backup Strategy
```bash
# Automated daily backups
#!/bin/bash
# backup.sh
DATE=$(date +%Y%m%d_%H%M%S)
docker exec mllabs_mongo mongodump --out /backup/$DATE --db mllabs
aws s3 sync /backup s3://mllabs-backups/
```

## Troubleshooting

### Common Issues

#### Port Already in Use
```bash
# Find and kill process using port
lsof -ti:3000 | xargs kill -9
lsof -ti:5000 | xargs kill -9
```

#### Database Connection Issues
```bash
# Check MongoDB status
docker exec mllabs_mongo mongo --eval "db.runCommand('ping')"

# Reset MongoDB data
docker-compose down
docker volume rm mllabs_mongodb_data
docker-compose up -d mongodb
```

#### File Upload Issues
```bash
# Check upload directory permissions
docker exec mllabs_api ls -la /app/uploads
docker exec mllabs_api chmod 755 /app/uploads
```

#### Memory Issues
```bash
# Monitor container memory usage
docker stats mllabs_api mllabs_frontend mllabs_mongo

# Increase container memory limits in docker-compose.yml
deploy:
  resources:
    limits:
      memory: 1G
```

## CI/CD Pipeline (GitHub Actions)

### .github/workflows/deploy.yml
```yaml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: |
          npm install
          npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway deploy
```

## Scaling Considerations

### Load Balancing
```yaml
# docker-compose.scale.yml
services:
  api:
    deploy:
      replicas: 3
  nginx:
    depends_on:
      - api
    ports:
      - "80:80"
```

### Database Sharding
```javascript
// MongoDB sharding setup
sh.enableSharding("mllabs")
sh.shardCollection("mllabs.users", { "_id": "hashed" })
sh.shardCollection("mllabs.progress", { "userId": 1, "courseId": 1 })
```
