/**
 * index.js - This script will be used to initiate the Node.js server for this project
 * @author Jordan Locke
 * @version 0.2
 * @brief Calls function to start server
 * 
 * @author Jordan Locke
 * @version 0.3
 * @brief A modular approach to starting web-server. Keeps a list of all potential handlers
 * 
 * @author Jordan Locke
 * Minor refactor to improve lifecycle of server and for convenient integration testing
 * 
 */
"use strict"

const { createServer } = require('./server/server');
const router = require('./server/router');

var handle = {};

//Defines required handlers and creates http server object
function createApp(){
    handle['/'] = require('./server/handlers/start').reqStart;
    handle['/css'] = require('./server/handlers/handleCSS').reqCSS;
    handle['/img'] = require('./server/handlers/handleImg').reqImg;
    handle['/js'] = require('./server/handlers/handleJS').reqJS;
    handle['/html'] = require('./server/handlers/handleHTML').reqHTML;
    handle['/handleLiveWeather'] = require('./server/handlers/handleLiveData').handleLiveWeather;
    handle['/handleArduinoPost'] = require('./server/handlers/weatherRoute').handleWeatherPost;

    return createServer(router.route, handle);
}

if(require.main === module){
    const port = Number(process.env.PORT) || 3000;
    const server = createApp();

    server.listen(port, () => {
        const addr = server.address();
        console.log(`Server PID: ${process.pid} `);
        const host = (addr.address === '::' || addr.address === '0.0.0.0')
        ? 'localhost' : addr.address;

        console.log(`Server running at http://${host}:${addr.port}`);
    });
}

exports.createApp = createApp;
