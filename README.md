# 🕵️‍♂️ Directory Stalker

A simple, reactive Node.js daemon that monitors a specified directory for deleted files and plays custom sounds/audio alerts in response.

---

## 🚀 Features

- **Directory Monitoring:** Watches a targeted directory for deleted (`unlink`) events using `chokidar`.
- **System Initialization Sound:** Plays a custom startup audio track to signal that the script is running.
- **Sequential Sound Alerts:** Chills and alerts you by playing consecutive sound files sequentially when a deletion event occurs.
- **Robust Path Validation:** Resolves paths and validates the existence of configured directories and audio files, falling back to safe defaults (like the current directory) if files or folders are missing.

---

## 🛠️ Installation & Setup

1. **Install Dependencies:**
   Ensure you have Node.js installed, then run:
   ```bash
   npm install
   ```

2. **Configure Environment Variables:**
   Create a `.env` file in the root directory (see the structure below).

3. **Start the Stalker:**
   Run the main script:
   ```bash
   node main.js
   ```

---

## ⚙️ Environment Variables (`.env` Structure)

The application depends on a `.env` file to locate target directories and audio cues. Below is the configuration structure:

```env
# Path to the directory you want to monitor for deletions
folder-path="/path/to/monitored/directory"

# Audio file played when the script initializes
audio_path_1="/path/to/startup-sound.mp3"

# Audio file played immediately upon file deletion
audio_path_2="/path/to/delete-alert-part-1.mp3"

# Audio file played sequentially after audio_path_2 completes
audio_path_3="/path/to/delete-alert-part-2.mp3"
```

### Note on Configuration
- You can use either `folder-path`, `folder_path`, or `FOLDER_PATH`.
- If no folder path is configured or the specified folder does not exist, the app will fall back to watching the current project directory.
- If any audio path is not configured or cannot be found on disk, the system will log a warning instead of crashing.
