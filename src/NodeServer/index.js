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

const defaultConfig = {
    port: process.env.PORT || 3000,
    weatherLogPath: process.env.WEATHER_LOG_PATH || './server/data/weatherLog.json'
};

//Defines required handlers and creates http server object
function createApp(config = defaultConfig){
    var handle = {};
    handle['/'] = require('./server/handlers/start').reqStart;
    handle['/css'] = require('./server/handlers/handleCSS').reqCSS;
    handle['/img'] = require('./server/handlers/handleImg').reqImg;
    handle['/js'] = require('./server/handlers/handleJS').reqJS;
    handle['/html'] = require('./server/handlers/handleHTML').reqHTML;
    const { handleLiveWeather } = require('./server/handlers/handleLiveData');
    const { handleWeatherPost } = require('./server/handlers/weatherRoute');

    handle['/handleLiveWeather'] = (req, res, pathname) =>
        handleLiveWeather(req, res, pathname, config.weatherLogPath);

    handle['/handleArduinoPost'] = (req, res, pathname) =>
        handleWeatherPost(req, res, pathname, config.weatherLogPath);

    return createServer(router.route, handle);
}

if(require.main === module){
    const port = Number(defaultConfig.port);
    const server = createApp(defaultConfig);

    server.listen(port, () => {
        const addr = server.address();
        console.log(`Server PID: ${process.pid} `);
        const host = (addr.address === '::' || addr.address === '0.0.0.0')
        ? 'localhost' : addr.address;

        console.log(`Server running at http://${host}:${addr.port}`);
    });
}

exports.createApp = createApp;
