const fs = require('fs');
const path = require('path');
const chokidar = require('chokidar');
const player = require("play-sound")();
require("dotenv").config();

// Resolve folder from environment variables or default to current directory
let folder = process.env.folder_path || process.env['folder-path'] || process.env.FOLDER_PATH;

if (!folder) {
    console.log("ℹ️ No watch folder path specified in environment variables. Defaulting to current directory.");
    folder = __dirname;
} else {
    folder = path.resolve(folder);
}

// Ensure the watch directory exists
if (!fs.existsSync(folder)) {
    console.warn(`⚠️ Warning: The configured directory "${folder}" does not exist. Falling back to current directory.`);
    folder = __dirname;
}

console.log(`Watching folder: ${folder}`);

// Function to play sounds with existence checks
const playSound = (audioPath, label, callback) => {
    if (!audioPath) {
        console.warn(`⚠️ Warning: No audio path defined for ${label}.`);
        if (callback) callback(new Error(`Missing path for ${label}`));
        return;
    }
    if (!fs.existsSync(audioPath)) {
        console.warn(`⚠️ Warning: Audio file for ${label} not found at: ${audioPath}`);
        if (callback) callback(new Error(`File not found for ${label}`));
        return;
    }
    player.play(audioPath, (err) => {
        if (err) {
            console.error(`Error playing ${label}:`, err);
            if (callback) callback(err);
        } else {
            if (callback) callback(null);
        }
    });
};

// Play intro sound
playSound(process.env.audio_path_1, "intro audio", () => {
    console.log("🎵 System initialized and ready.");
});

// Setup watcher
const watcher = chokidar.watch(folder, { ignoreInitial: true });

watcher.on("unlink", (filePath) => {
    console.log("⚠️ File deleted:", filePath);

    playSound(process.env.audio_path_2, "delete sound 1", (err) => {
        if (!err) {
            console.log("File Deleted 🗑️");
            
        }
    });
});

