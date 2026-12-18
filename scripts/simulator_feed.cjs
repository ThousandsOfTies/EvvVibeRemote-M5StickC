#!/usr/bin/env node
const feed = require('../repos/app/vibe-remote/pc/simulator_feed.cjs');
const { compactState } = require('./device_protocol.cjs');
const settings = { compactState, stateEndpoint: false };
module.exports = { startSimulatorFeed: options => feed.startSimulatorFeed(options, settings) };
if (require.main === module) void feed.run(settings);
