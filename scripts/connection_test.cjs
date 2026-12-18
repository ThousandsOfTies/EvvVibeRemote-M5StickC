#!/usr/bin/env node
const { run } = require('../repos/app/vibe-remote/pc/connection_test.cjs');
if (require.main === module) void run();
