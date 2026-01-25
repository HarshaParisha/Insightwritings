# Complete Backup Setup Guide for InsightWritings

This is a detailed, beginner-friendly guide to setting up automated monthly PostgreSQL backups to Google Drive using GitHub Actions.

---

## Table of Contents

1. [Overview](#overview)
2. [Part 1: Getting Your DATABASE_URL from Replit](#part-1-getting-your-database_url-from-replit)
3. [Part 2: Setting Up Google Cloud Credentials](#part-2-setting-up-google-cloud-credentials)
4. [Part 3: Creating Your Google Drive Backup Folder](#part-3-creating-your-google-drive-backup-folder)
5. [Part 4: Adding Secrets to GitHub](#part-4-adding-secrets-to-github)
6. [Part 5: Running Your First Test Backup](#part-5-running-your-first-test-backup)
7. [Part 6: Verifying Your Backup](#part-6-verifying-your-backup)
8. [Troubleshooting](#troubleshooting)

---

## Overview

The backup system automatically:
- Runs on the **1st of every month** at 2:00 AM UTC
- Creates a compressed PostgreSQL database dump
- Uploads it to your Google Drive folder
- Keeps the **last 6 backups** and deletes older ones
- Can be triggered manually anytime

**What you'll need:**
- Access to your Replit project
- A Google account (free)
- A GitHub account with your repository

**Estimated time:** 20-30 minutes

---

## Part 1: Getting Your DATABASE_URL from Replit

The DATABASE_URL is the connection string that allows the backup script to connect to your PostgreSQL database.

### Step 1.1: Open Your Replit Project

1. Go to [replit.com](https://replit.com) and log in
2. Open your InsightWritings project

### Step 1.2: Navigate to Secrets

1. Look at the left sidebar of your Replit workspace
2. Click on **"Tools"** at the bottom of the sidebar
3. Click on **"Secrets"** in the tools panel

   ![Secrets Location](https://docs.replit.com/images/repls/secrets-tool.png)

### Step 1.3: Find DATABASE_URL

1. In the Secrets panel, look for `DATABASE_URL` in the list
2. Click on it to reveal the value
3. Click the **copy button** (clipboard icon) to copy the entire value

### Step 1.4: Verify the Format

Your DATABASE_URL should look like this:
```
postgresql://username:password@hostname:port/database_name?sslmode=require
```

Example:
```
postgresql://neondb_owner:abc123xyz@ep-cool-meadow-123456.us-east-2.aws.neon.tech/neondb?sslmode=require
```

**Important:** 
- Copy the ENTIRE string including `postgresql://` at the start
- Do not modify or shorten it
- Keep this value secure - it contains your database password

### Step 1.5: Save Temporarily

Paste this value into a temporary text file on your computer. You'll need it when adding GitHub secrets later.

**Security tip:** Delete this file after you've added it to GitHub secrets.

---

## Part 2: Setting Up Google Cloud Credentials

You need to create a "service account" - a special type of Google account that allows automated programs to access Google Drive.

### Step 2.1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Sign in with your Google account
3. If this is your first time:
   - Accept the Terms of Service
   - You may see a welcome dialog - click "Select a project" at the top

4. Click **"Select a project"** dropdown at the top of the page
5. Click **"NEW PROJECT"** in the popup
6. Enter a project name: `InsightWritings Backups`
7. Click **"CREATE"**
8. Wait a few seconds for the project to be created
9. Make sure your new project is selected (check the dropdown at the top)

### Step 2.2: Enable Google Drive API

1. In the left sidebar, click **"APIs & Services"** > **"Library"**
2. In the search box, type `Google Drive API`
3. Click on **"Google Drive API"** in the results
4. Click the blue **"ENABLE"** button
5. Wait for it to enable (you'll see "API Enabled" or be redirected to the API dashboard)

### Step 2.3: Create a Service Account

1. In the left sidebar, click **"APIs & Services"** > **"Credentials"**
2. Click **"+ CREATE CREDENTIALS"** at the top
3. Select **"Service account"**
4. Fill in the form:
   - **Service account name:** `backup-service`
   - **Service account ID:** Will auto-fill (like `backup-service@...`)
   - **Description:** `Automated database backup service`
5. Click **"CREATE AND CONTINUE"**
6. On the "Grant this service account access" step, just click **"CONTINUE"** (skip it)
7. On the "Grant users access" step, click **"DONE"**

### Step 2.4: Create and Download the JSON Key

1. You should now see your service account listed on the Credentials page
2. Click on the email address of your new service account (e.g., `backup-service@insightwritings-backups.iam.gserviceaccount.com`)
3. Click on the **"KEYS"** tab
4. Click **"ADD KEY"** > **"Create new key"**
5. Select **"JSON"** format
6. Click **"CREATE"**
7. A JSON file will automatically download to your computer
8. **IMPORTANT:** Keep this file safe! It contains your credentials.

### Step 2.5: Note the Service Account Email

Before leaving this page:
1. Copy the service account email address (e.g., `backup-service@insightwritings-backups.iam.gserviceaccount.com`)
2. Save it somewhere - you'll need it to share your Google Drive folder

---

## Part 3: Creating Your Google Drive Backup Folder

### Step 3.1: Create the Folder

1. Go to [Google Drive](https://drive.google.com/)
2. Make sure you're signed in with your Google account
3. Click **"+ New"** button (top left)
4. Click **"New folder"**
5. Name it: `InsightWritings Database Backups`
6. Click **"Create"**

### Step 3.2: Share with Your Service Account

1. Right-click on the folder you just created
2. Click **"Share"**
3. In the "Add people and groups" field, paste your **service account email** (from Step 2.5)
   - Example: `backup-service@insightwritings-backups.iam.gserviceaccount.com`
4. Make sure the dropdown says **"Editor"** (not Viewer)
5. Uncheck "Notify people" (service accounts don't have email)
6. Click **"Share"**
7. If you see a warning about sharing outside your organization, click **"Share anyway"**

### Step 3.3: Get the Folder ID

1. Double-click on your folder to open it
2. Look at the URL in your browser's address bar
3. It will look like this:
   ```
   https://drive.google.com/drive/folders/1aBcDeFgHiJkLmNoPqRsTuVwXyZ12345
   ```
4. The folder ID is the long string after `/folders/`
   - In this example: `1aBcDeFgHiJkLmNoPqRsTuVwXyZ12345`
5. Copy this folder ID - you'll need it for GitHub secrets

**Tip:** The folder ID is usually 33 characters long and contains letters, numbers, and dashes.

---

## Part 4: Adding Secrets to GitHub

Now you'll add all three credentials to your GitHub repository as encrypted secrets.

### Step 4.1: Navigate to Repository Settings

1. Go to your GitHub repository page
2. Click on **"Settings"** tab (at the top, after Code, Issues, Pull requests...)
3. In the left sidebar, scroll down and click **"Secrets and variables"**
4. Click **"Actions"**

### Step 4.2: Add DATABASE_URL Secret

1. Click **"New repository secret"**
2. Fill in:
   - **Name:** `DATABASE_URL`
   - **Secret:** Paste the entire DATABASE_URL you copied from Replit
3. Click **"Add secret"**

### Step 4.3: Add GOOGLE_DRIVE_CREDENTIALS Secret

1. Click **"New repository secret"**
2. Fill in:
   - **Name:** `GOOGLE_DRIVE_CREDENTIALS`
   - **Secret:** You need to paste the ENTIRE contents of your JSON key file

**How to get the JSON contents:**
1. Open the JSON file you downloaded in Step 2.4 with a text editor:
   - Windows: Right-click > Open with > Notepad
   - Mac: Right-click > Open With > TextEdit
   - Or use VS Code if you have it
2. Select ALL the text (Ctrl+A or Cmd+A)
3. Copy it (Ctrl+C or Cmd+C)
4. Paste it into the Secret field on GitHub

The JSON should look something like this:
```json
{
  "type": "service_account",
  "project_id": "insightwritings-backups",
  "private_key_id": "abc123...",
  "private_key": "-----BEGIN PRIVATE KEY-----\nMIIE...",
  "client_email": "backup-service@insightwritings-backups.iam.gserviceaccount.com",
  "client_id": "123456789",
  ...
}
```

3. Click **"Add secret"**

### Step 4.4: Add GOOGLE_DRIVE_FOLDER_ID Secret

1. Click **"New repository secret"**
2. Fill in:
   - **Name:** `GOOGLE_DRIVE_FOLDER_ID`
   - **Secret:** Paste the folder ID you copied in Step 3.3
3. Click **"Add secret"**

### Step 4.5: Verify All Secrets Are Added

You should now see three secrets listed:
- `DATABASE_URL`
- `GOOGLE_DRIVE_CREDENTIALS`
- `GOOGLE_DRIVE_FOLDER_ID`

---

## Part 5: Running Your First Test Backup

### Step 5.1: Make Sure the Workflow File is in Your Repository

1. Go to your repository's Code tab
2. Navigate to `.github/workflows/`
3. Verify `monthly-db-backup.yml` exists

If it doesn't exist, you may need to push it to GitHub:
```bash
git add .github/workflows/monthly-db-backup.yml
git commit -m "Add database backup workflow"
git push origin main
```

### Step 5.2: Trigger a Manual Backup

1. Go to your repository on GitHub
2. Click on the **"Actions"** tab
3. In the left sidebar, click on **"Monthly PostgreSQL Backup to Google Drive"**
4. You'll see a message: "This workflow has a workflow_dispatch event trigger"
5. Click **"Run workflow"** dropdown on the right
6. Keep the branch as `main` (or your default branch)
7. Click the green **"Run workflow"** button

### Step 5.3: Monitor the Backup Progress

1. Refresh the page after a few seconds
2. You should see a new workflow run appear (with an orange dot = running)
3. Click on it to see the details
4. You can expand each step to see the logs:
   - "Install PostgreSQL client" - Installing necessary tools
   - "Create backup" - Creating the database dump
   - "Upload to Google Drive" - Uploading to your folder
   - "Cleanup old backups" - Managing retention

5. Wait for all steps to complete (green checkmarks)

---

## Part 6: Verifying Your Backup

### Step 6.1: Check Google Drive

1. Go to [Google Drive](https://drive.google.com/)
2. Navigate to your "InsightWritings Database Backups" folder
3. You should see a file named like: `insightwritings_backup_2024-01-25_020000.sql.gz`

### Step 6.2: Verify the File

1. Check the file size - it should be at least a few KB (depends on your data)
2. Download the file to verify it's not corrupted:
   - Click on the file
   - Click the download button

### Step 6.3: (Optional) Test the Backup Locally

If you want to verify the backup contains valid data:

1. Extract the file (it's gzip compressed):
   ```bash
   gunzip insightwritings_backup_2024-01-25_020000.sql.gz
   ```

2. Open the .sql file in a text editor and verify it contains:
   - CREATE TABLE statements
   - INSERT statements with your data
   - Your journals, categories, articles, etc.

### Step 6.4: Verify Cleanup Works

After you have more than 6 backups (over 6 months), the cleanup will automatically delete the oldest ones. You can verify this by:
1. Running the workflow manually multiple times with test data
2. Checking that only 6 files remain in Google Drive

---

## Troubleshooting

### Backup fails at "Create backup" step

**Error:** "Connection refused" or "Could not connect to server"

**Solution:**
- Verify your DATABASE_URL is correct and complete
- Make sure you copied the entire string including `postgresql://`
- The Replit database should allow external connections - this is the default

### Backup fails at "Upload to Google Drive" step

**Error:** "Permission denied" or "File not found"

**Solution:**
1. Verify GOOGLE_DRIVE_FOLDER_ID is correct (the long string, not the folder name)
2. Make sure you shared the folder with the service account email
3. Verify the service account has "Editor" access (not just "Viewer")

### Backup fails at "Cleanup old backups" step

**Error:** "Invalid credentials" or "Authentication failed"

**Solution:**
1. Make sure GOOGLE_DRIVE_CREDENTIALS contains the COMPLETE JSON file contents
2. Check that the JSON is properly formatted (starts with `{` and ends with `}`)
3. Verify the Google Drive API is enabled in your Google Cloud project

### File uploads but is empty (0 bytes)

**Solution:**
- Check if your database has any data
- Verify the DATABASE_URL points to the correct database
- Look at the "Create backup" step logs for error messages

### Cannot find the Actions tab on GitHub

**Solution:**
- Make sure you're on your repository page (not the main GitHub page)
- Actions should be between "Pull requests" and "Projects" tabs
- If you don't see it, go to Settings > Actions > General and enable Actions

---

## Backup Schedule

The backup runs automatically according to this schedule:
- **When:** 1st day of every month
- **Time:** 2:00 AM UTC

To change the schedule, edit `.github/workflows/monthly-db-backup.yml` and modify the cron expression:

```yaml
schedule:
  - cron: '0 2 1 * *'  # minute hour day month weekday
```

Common schedules:
| Schedule | Cron Expression |
|----------|-----------------|
| Monthly (1st at 2AM) | `0 2 1 * *` |
| Weekly (Sunday at 3AM) | `0 3 * * 0` |
| Daily at 2AM | `0 2 * * *` |
| Twice a month | `0 2 1,15 * *` |

---

## Manual Restore

If you ever need to restore from a backup:

1. Download the backup file from Google Drive
2. Decompress it:
   ```bash
   gunzip insightwritings_backup_YYYY-MM-DD_HHMMSS.sql.gz
   ```
3. Restore to your database:
   ```bash
   psql "$DATABASE_URL" < insightwritings_backup_YYYY-MM-DD_HHMMSS.sql
   ```

**Warning:** This will overwrite all existing data in your database!

---

## Security Best Practices

1. **Never share your JSON key file** - Anyone with it can access your Google Drive
2. **Delete local copies** - After adding to GitHub secrets, delete local text files with credentials
3. **Rotate keys periodically** - Consider regenerating the JSON key every year
4. **Monitor access** - Check Google Cloud audit logs if you suspect unauthorized access
5. **Use dedicated folder** - Only share the backup folder, not your entire Drive

---

## Getting Help

If you encounter issues not covered in this guide:
1. Check the GitHub Actions logs for specific error messages
2. Verify all three secrets are correctly configured
3. Test that Google Drive sharing is working by manually uploading a file
4. For Replit-specific issues, refer to [Replit documentation](https://docs.replit.com/)
