/**
 * @author Jordan Locke
 * @version 0.1
 * @brief A script that routes Arduino POST requests
 * 
 * @author Jordan Locke
 * @version 0.2
 * @brief Refactoring to new handler standards
 * 
 * @todo
 * - Consider a better sorting system to take in more data, for now, could use multiple JSON files for different years, or simply move straight to a database
 */
"use strict"
const collectRequestBody = require('../utils/weatherParser').collectRequestBody;
const validatePayload = require('../utils/weatherValidation').validatePayload;
const resMsg = require('../utils/resMsg').resMsg;
const {checkFileExists, readWeatherFile, writeWeatherFile} = require('../utils/weatherStorage');

async function handleWeatherPost(req, res, pathname, logPath = 'server/data/weatherLog.json') {
    try {
        const bodyJSON = await collectRequestBody(req);
        let isValid = validatePayload(bodyJSON);
        if(!isValid){
            resMsg(res, 400, "Invalid or Malformed Weather Data");
            return;
        }
        
        //Append valid request data to a log file
        await checkFileExists(logPath);
        const weatherJSON = await readWeatherFile(logPath);
        weatherJSON.push(bodyJSON);
        await writeWeatherFile(logPath, weatherJSON);

        //Response
        console.log("Arduino Data:", bodyJSON); //Console Log for Debugging
        resMsg(res, 200, "Data Recieved");
    } catch (err) {
        console.error(err);
        resMsg(res, 400, err);
    }
}

module.exports = { handleWeatherPost };