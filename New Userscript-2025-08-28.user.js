// ==UserScript==
// @name         New Userscript
// @namespace    http://tampermonkey.net/
// @version      2025-08-28
// @description  try to take over the world!
// @author       You
// @match        https://www.geo-fs.com/geofs.php?v=3.9
// @icon         https://www.google.com/s2/favicons?sz=64&domain=geo-fs.com
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    // ==UserScript==
// @name         DC-8-73 for GeoFS
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Adds McDonnell Douglas DC-8-73 to GeoFS
// @author       You
// @match        https://*.geo-fs.com/*
// @grant        none
// ==/UserScript==

(function() {
    'use strict';

    const waitForAircraftList = setInterval(() => {
        if (typeof geofs !== "undefined" && geofs.api && geofs.api.aircraft) {
            clearInterval(waitForAircraftList);

            geofs.api.aircraft.AIRCRAFT.push({
                id: 9999,
                name: "McDonnell Douglas DC-8-73",
                description: "Classic long-range quadjet",
                model: "https://Surfer1089.github.io/dc8-model/dc8-73.gltf",
                 mics: {
                    mass: 151000,
                    wingArea: 367.4,
                    thrust: [22000, 22000, 22000, 22000],
                    maxSpeed: 488,
                    stallSpeed: 120,
                    takeoffSpeed: 160,
                    landingSpeed: 140,
                    dragCoefficient: 0.02,
                    liftCoefficient: 1.2
                }
            });

            console.log("✅ DC-8-73 loaded into GeoFS!");
        }
    }, 1000);
})();

})();