import Ajv from "ajv";
import chalk from 'chalk';
import {itemsArraySchema} from '../../models/item.js'
import { bulkInsertItems } from "../../dao/bulkInsertItems.js";

export async function seed () {
    try {
        // Get and validate data
        const data= await import('../data/items.json', { with: { type: "json" }})
        const items=data.default;
        if(!dataValid(items)) return;

        // Insert data to database
        if(await bulkInsertItems(items)){         
            console.log(
                chalk.green.bold('Items have been added successfully!')
            )
        } 
    } 
    catch (err) {
        console.error(chalk.red.bold("Data Seed failed:"), err.message);
    }
}

const dataValid= (data) => {
    try {  
        const ajv = new Ajv({ allErrors: true, $data: true });  
        const validate= ajv.compile(itemsArraySchema);
        const valid = validate(data);

        if (!valid) {
            console.error(chalk.red.bold("Json data has following error(s):"));
            console.error(JSON.stringify(validate.errors)); 
        }     
        return valid;
    } 
    catch (err) {
        console.error(chalk.red.bold("Unexpected data validation error:"),  err.message);
    }

}