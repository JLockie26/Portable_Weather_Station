/**
 * @author Jordan Locke
 * @description Functions for reading, writing, and checking existence of a weather log file on the server
 */
"use strict"
const fs = require('fs').promises;

//Check existence of weather log file
async function checkFileExists(path) {
    try {
        await fs.access(path);
    } catch (err) {
        if(err.code === "ENOENT"){
            console.log("File Does Not Exist");
            const defaultContent = "[]"; //Ensures that JSON object is an array when read in
            await fs.writeFile(path, defaultContent, "utf8");
        } else {
            throw err;
        }
    }
}

//Encapsulated read/write functions
async function readWeatherFile(path) {
    await checkFileExists(path);
    const data = await fs.readFile(path, "utf8");
    return JSON.parse(data);
}

async function writeWeatherFile(path, dataObject) {
    const dataString = JSON.stringify(dataObject, null, 2);
    await fs.writeFile(path, dataString, "utf8");
}

module.exports = {checkFileExists, readWeatherFile, writeWeatherFile};