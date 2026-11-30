/**
 * @author Jordan Locke
 * @description Validates JSON formatting of incoming weather station data before appending to weather log file.
 *              Currently demonstrates simple validation, more robust validation to come in future iterations
 */
"use strict"

const ranges = {
    temp: [0, 50],
    humid: [0, 100],
    press: [300, 1100]
};

function validatePayload(bodyJSON){
    if(!bodyJSON || typeof bodyJSON !== "object" || Array.isArray(bodyJSON))
        return false;

    return Object.entries(ranges).every(([key, [min, max]]) =>
        Number.isFinite(bodyJSON[key]) &&
        bodyJSON[key] >= min &&
        bodyJSON[key] <= max
    );
}

module.exports = {validatePayload};