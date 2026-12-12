const EventEmitter = require("events");

const appEvents = new EventEmitter();

// Listen for user registration
appEvents.on("userRegistered", (username) => {
    console.log(`New user registered: ${username}`);
});

// Listen for note creation
appEvents.on("noteCreated", (title) => {
    console.log(`New note created: ${title}`);
});

module.exports = appEvents;