# Monthly PostgreSQL Backup Setup Guide

This guide explains how to configure automated monthly backups of your InsightWritings database to Google Drive using GitHub Actions.

## Overview

The backup system:
- Runs on the 1st of every month at 2:00 AM UTC
- Creates a compressed PostgreSQL dump
- Uploads to your Google Drive folder
- Automatically deletes backups older than 6 months
- Can be triggered manually anytime

## Prerequisites

1. A GitHub repository for this project
2. A Google Cloud account (free tier works)
3. Your Replit DATABASE_URL

## Step 1: Create Google Cloud Service Account

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Enable the **Google Drive API**:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Drive API"
   - Click "Enable"

4. Create a Service Account:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "Service Account"
   - Name it (e.g., "backup-service")
   - Click "Create and Continue"
   - Skip the optional steps, click "Done"

5. Create a Key:
   - Click on your new service account
   - Go to "Keys" tab
   - Click "Add Key" > "Create new key"
   - Select "JSON" format
   - Download the JSON file (keep it safe!)

## Step 2: Set Up Google Drive Folder

1. Go to [Google Drive](https://drive.google.com/)
2. Create a new folder (e.g., "InsightWritings Backups")
3. Right-click the folder > "Share"
4. Share with your service account email (found in the JSON file as `client_email`)
5. Give it "Editor" access
6. Get the folder ID from the URL:
   - Open the folder
   - The URL will be: `https://drive.google.com/drive/folders/FOLDER_ID_HERE`
   - Copy the `FOLDER_ID_HERE` part

## Step 3: Configure GitHub Secrets

1. Go to your GitHub repository
2. Navigate to "Settings" > "Secrets and variables" > "Actions"
3. Add these three secrets:

### DATABASE_URL
- Name: `DATABASE_URL`
- Value: Your Replit PostgreSQL connection string
- Find it in Replit: Tools > Secrets > DATABASE_URL

### GOOGLE_DRIVE_CREDENTIALS
- Name: `GOOGLE_DRIVE_CREDENTIALS`
- Value: The entire contents of your downloaded JSON key file
- Copy/paste the whole JSON (including curly braces)

### GOOGLE_DRIVE_FOLDER_ID
- Name: `GOOGLE_DRIVE_FOLDER_ID`
- Value: The folder ID from Step 2

## Step 4: Push to GitHub

```bash
git add .github/workflows/monthly-db-backup.yml
git commit -m "Add monthly database backup workflow"
git push origin main
```

## Testing the Backup

1. Go to your GitHub repository
2. Click "Actions" tab
3. Select "Monthly PostgreSQL Backup to Google Drive"
4. Click "Run workflow" > "Run workflow"
5. Wait for completion and check your Google Drive folder

## Backup Schedule

The backup runs automatically on:
- **Schedule**: 1st of every month at 2:00 AM UTC
- **Cron expression**: `0 2 1 * *`

To change the schedule, edit `.github/workflows/monthly-db-backup.yml`:
```yaml
schedule:
  - cron: '0 2 1 * *'  # Minute Hour Day Month Weekday
```

Examples:
- Weekly (Sunday 3AM): `0 3 * * 0`
- Bi-weekly: `0 2 1,15 * *`
- Daily: `0 2 * * *`

## Retention Policy

The system keeps the **last 6 backups** and automatically deletes older ones. To change this:

Edit the workflow file and change `files.length > 6` to your preferred number.

## Manual Restore

To restore from a backup:

1. Download the backup file from Google Drive
2. Decompress: `gunzip insightwritings_backup_YYYY-MM-DD.sql.gz`
3. Restore: `psql $DATABASE_URL < insightwritings_backup_YYYY-MM-DD.sql`

## Troubleshooting

### Backup fails with authentication error
- Verify GOOGLE_DRIVE_CREDENTIALS is the complete JSON content
- Check service account has Editor access to the Drive folder

### Cannot connect to database
- Verify DATABASE_URL is correct
- Check if Replit database is accessible externally

### Folder not found
- Verify GOOGLE_DRIVE_FOLDER_ID is correct
- Ensure folder is shared with service account email

## Security Notes

- Never commit credentials to the repository
- Use GitHub Secrets for all sensitive values
- Service account only has access to the specific folder you share
- Consider enabling 2FA on your Google account
