/**
 * @author Jordan Locke
 * @description A script to parse weather station request body 
 */
"use strict"

//Collects incoming request chunks, converts final string into JSON format
function collectRequestBody(req) {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", weatherChunk => {
            body += weatherChunk.toString();
        });

        req.on("end", () => {
            //Validate request body structure
            try {
                resolve(JSON.parse(body));
            } catch(err) {
                reject(err);
            }
        });

        req.on("error", reject);
    });
}

module.exports = {collectRequestBody};