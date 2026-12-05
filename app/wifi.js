wifi.js
import os from 'os';
import { execSync } from 'child_process';

// Helper to run terminal commands
const runCommand = (command) => {
 try {
 return execSync(command, { encoding: 'utf-8' });
 } catch (error) {
 return null;
 }
};

// Function to get WiFi password on Windows
const getWindowsPassword = (ssid) => {
 const command = `netsh wlan show profile name="${ssid}" key=clear`;
 const output = runCommand(command);
 if (!output) return "Error: Network not found or no internet connection.";

 const lines = output.split('\n');
 for (let line of lines) {
 if (line.toLowerCase().includes('key content')) {
 const parts = line.split(':');
 return parts[1] ? parts[1].trim(): 'Password not found';
 }
 }
 return "Password not found";
};

// Function to get WiFi password on macOS
const getMacPassword = (ssid) => {
 // Check if connected to the specific SSID
 const currentSSIDCommand = "networksetup -getairportnetwork en0 2>/dev/null || networksetup -getwifihostname 2>/dev/null || echo 'Unknown'";
 const currentSSID = runCommand(currentSSIDCommand).trim();

 if (!currentSSID.includes(ssid)) {
 return "Error: You are not connected to this specific network.";
 }

 // Get password from keychain
 const securityCommand = `security find-generic-password -wa "${ssid}" 2>/dev/null`;
 const password = runCommand(securityCommand);
 return password ? password.trim(): "Error: Password not found in keychain.";
};

// Function to get WiFi password on Linux
const getLinuxPassword = (ssid) => {
 return "Linux support requires accessing WPA supplicant config. This simple script focuses on Windows and macOS.";
};

export function getWiFiPassword(ssid) {
 const platform = os.platform();
 if (platform === 'win32') {
 return getWindowsPassword(ssid);
 } else if (platform === 'darwin') {
 return getMacPassword(ssid);
 } else {
 return getLinuxPassword(ssid);
 }
}
