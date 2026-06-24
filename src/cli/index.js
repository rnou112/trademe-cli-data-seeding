#! /usr/bin/env node
import { program } from 'commander';
import {seed,remove} from './commands/index.js'

program
    .command('seed-data') 
    .description('Add items to database, from a data file')
    .action(seed)

    
program
    .command('remove-data') 
    .description('Remove all items from database')
    .action(remove)

/*
program
    .command('remove-single') 
    .description('Add items data to database')
    .action(seed)
*/

program.parse()