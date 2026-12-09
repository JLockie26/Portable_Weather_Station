/**
 * @author Jordan Locke
 * @version 0.1
 * @brief A simple web server to develop understanding of Web Development, JavaScript, and Node JS.
 *        This web server will eventually serve a webpage / web application to client browsers, and receieve information from the Arduino weather station
 * 
 * @author Jordan Locke
 * @version 0.2
 * Refactored for a more modular design. Serve now started via index.js, which calls this script to pass request to router function
 *
 * @author Jordan Locke
 * Minor refactor to improve lifecycle of server and for convenient integration testing
 * 

 */
"use strict"

const http = require('http');
const url = require('url');


function createServer(route, handle){
    return http.createServer((req, res) =>{
        const pathname = url.parse(req.url).pathname;
        route(req, res, handle, pathname);
        console.log("Request Pathname is: " + pathname);
    });
}

exports.createServer = createServer;