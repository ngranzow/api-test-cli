#!/usr/bin/env node

import { Command } from 'commander';
import * as fs from 'fs';
import * as path from 'path';
import axios from 'axios';
import chalk from 'chalk';

interface Test {
    name: string;
    method: string;
    path: string;
    expectedStatus: number;
}

interface TestConfig {
    baseUrl: string;
    tests: Test[];
}

const program = new Command();

program
  .name('api-test')
  .description('A simple CLI tool for testing APIs')
  .version('1.0.0');

program
  .command('run')
  .description('Run the API test')
  .argument('<file>', 'Path to test file')
  .action(async (file) => {
    console.log(chalk.blue(`Reading tests from: ${file}\n`));
    
    // Read the file
    const filePath = path.resolve(file);
    const fileContent = fs.readFileSync(filePath, 'utf-8');
    const config = JSON.parse(fileContent);

    console.log(chalk.cyan(`Base URL: ${config.baseUrl}`));
    console.log(chalk.cyan(`Running ${config.tests.length} tests...\n`));

    let passed = 0;
    let failed = 0;

    // Run each test
    for (const test of config.tests) {
      const url = `${config.baseUrl}${test.path}`;
      console.log(`Testing: ${test.name}`);
      console.log(`${test.method} ${url}`);
      
      try {
        const response = await axios({
          method: test.method,
          url: url
        });
        
        const passed = response.status === test.expectedStatus;
        
        if (passed) {
          console.log(`✅ PASS - Status: ${response.status}`);
        } else {
          console.log(`❌ FAIL - Expected: ${test.expectedStatus}, Got: ${response.status}`);
        }
      } catch (error: any) {
        console.log(`❌ ERROR - ${error.message}`);
      }
      
      console.log('');
    }

    // Summary
    console.log(chalk.bold('\n========== SUMMARY =========='));
    console.log(`${chalk.green(`Passed: ${passed}`)}`);
    console.log(`${chalk.red(`Failed: ${failed}`)}`);
    console.log(chalk.cyan(`Total: ${passed + failed}`));
  });

program.parse();