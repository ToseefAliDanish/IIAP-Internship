# Day 3 - Real-Time Updates

## Overview

Today I studied real-time communication in web applications
and built a Live IT Operations Status Board.

The project uses Node.js, Express and Socket.IO to update
system statuses without refreshing the browser.

## Concepts Studied

### 1. Real-Time Updates

Real-time updates allow applications to receive new information
without manually refreshing the page.

### 2. Polling

Polling is a technique where the browser repeatedly sends
requests to the server to check for updated information.

### 3. Server-Sent Events (SSE)

SSE allows the server to continuously send updates to the
browser through a persistent HTTP connection.

### 4. WebSockets

WebSockets provide persistent two-way communication between
the browser and server.

### 5. Socket.IO

Socket.IO is a JavaScript library for real-time,
bidirectional communication.

Important methods:

- io.on()
- socket.emit()
- socket.on()
- io.emit()

### 6. Live Dashboards

A live dashboard automatically updates information when
new data is received from the server.

### 7. Live Notifications

Notifications inform users about important system events
without requiring a page refresh.

## Hands-On Project

Live IT Operations Status Board.

### Technologies

- HTML
- CSS
- JavaScript
- Node.js
- Express
- Socket.IO

### Project Structure

Day-3-Live-Status-Board/

- server.js
- index.html
- package.json

## Features

- Live system monitoring
- Online system counter
- Offline system counter
- Maintenance system counter
- Automatic status updates
- Live notifications
- Socket connection indicator
- Multiple connected clients

## Installation

Install dependencies:

npm install express socket.io

## Run Project

node server.js

Open:

http://localhost:3000

## Testing

1. Open the dashboard.
2. Wait for automatic status changes.
3. Open multiple browser tabs.
4. Verify that all connected dashboards receive updates.
5. Stop the server and observe the connection indicator.
6. Restart the server and verify reconnection.

## Important Learning

Polling repeatedly requests data.

SSE sends updates from server to browser.

WebSockets support two-way communication.

Socket.IO makes real-time communication easier.

## Completion

- [ ] Understand polling
- [ ] Understand SSE
- [ ] Understand WebSockets
- [ ] Understand Socket.IO
- [ ] Build a live status board
- [ ] Test multiple connected clients
- [ ] Understand real-time notifications
