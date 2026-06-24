#! /usr/bin/env node
import dotenv from 'dotenv';
dotenv.config();
import { program } from 'commander';
import {seed} from './commands/seed.js'
import {remove} from './commands/remove.js'

program
    .command('seed-data') 
    .description('Add items to database, from a data file')
    .action(seed)

    
program
    .command('remove-data') 
    .description('Remove all items from database')
    .action(remove)

program.parse()