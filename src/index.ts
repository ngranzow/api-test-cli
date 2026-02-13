#!/usr/bin/env node

import { Command } from 'commander';
import * as fs from 'fs';
import * as path from 'path';

const program = new Command();

program
  .name('api-test')
  .description('A simple CLI tool for testing APIs')
  .version('1.0.0');

program
  .command('run')
  .description('Run the API test')
  .argument('<file>', 'Path to test file')
  .action((file) => {
    console.log(`Running tests from: ${file}\n`);
    
    // Read the file
    const filePath = path.resolve(file);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const config = JSON.parse(fileContent);

    // Debug: log the entire config
    console.log('Loaded config:', JSON.stringify(config, null, 2));
    console.log(' ');

    console.log(`Base URL: ${config.baseUrl}`);
    console.log(`Number of tests: ${config.tests.length}\n`);

    // List all tests
    config.tests.forEach((test: any, index: number) => {
      console.log(`${index + 1}. ${test.name}`);
      console.log(`   ${test.method} ${config.baseUrl}${test.path}`);
    });
  });

program.parse();