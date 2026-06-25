# Mission 5 Phase 1 Readme

This project requires working on Auction data for Trademe. Two essential components of the assignment includes:
- Cerating a CLI tool to seed data into local MongoDB database or delete data from it.
- Creating an API to retrieve items that matching a keyword search from the MongoDB.

## Setup

Follow the following steps to install and run the applications.

1. At root, run the following command
    - npm install
2. Create .env file at root, and update the following environment variables
    - API_PORT 
    - MONGO_URI
    - MONGO_DATABASE
3. To run API
    - cd api
    - npm start
4. Install package to run CLI tool. Needs to run the installation command at root
    - cd ..
    - npm i -g
5. Test CLI, with any of the following commands
    - auction --help
    - auction seed-data
    - auction remove-data

