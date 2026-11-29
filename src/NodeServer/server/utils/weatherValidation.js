/**
 * @author Jordan Locke
 * @description Validates JSON formatting of incoming weather station data before appending to weather log file.
 *              Currently demonstrates simple validation, more robust validation to come in future iterations
 */
"use strict"

function validatePayload(bodyJSON){
    let isValid = false;

    //Validate request body values
    if(typeof bodyJSON.temp !== "number" || typeof bodyJSON.humid !== "number"){
        return isValid;
    }
    return isValid = true;
}

module.exports = {validatePayload};