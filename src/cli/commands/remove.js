import chalk from 'chalk';
import { deleteItems } from "../../dao/deleteItems.js";

export async function remove () {
    try {       
        // Clear database 
        if(await deleteItems()){         
            console.log(
                chalk.green.bold('Items are deleted successfully!')
            )
        } 
    } 
    catch (err) {
        console.error(chalk.red.bold("Data Removal failed:"), err.message);
    }
}
