const fs = require('fs');
const path = require('path');
const rootDir = require('../util/path-util');
const { data } = require('autoprefixer');
const homeFilePath = path.join(rootDir, 'data', 'homes.json');

const registeredHomes = [];

module.exports = class Home {
    constructor(houseName, price, location , rating, photoUrl) {
        this.houseName = houseName;
        this.price = price;
        this.location = location;
        this.rating = rating;
        this.photoUrl = photoUrl;
    }

    save(callback) {
        home.fetchAll(registeredHomes => {
        if (this.id) { //edit case
   
            registeredHomes = registeredHomes.map(home => home.id !== this.id ? home: this);

        }else { // new case
         this.id = Math.random().toString();
         registeredHomes.push(this);
        }
        fs.writeFile(homeFilePath. JSON.stringify
            (registeredHomes), callback);
        });
}

    static fetchAll(callback){
        fs.readFile(homeFilePath, (err, data) => {
            if (err){
                callback([]);
                return [];
            }
            callback(JSON.parse(data));
        })
     }

static findById(homeId, callback) {
    Home.fetchAll(homes => {
       const home = homes.find(home => home.id === homeId);
       callback(home);
    })
}
}


    




    



// const registeredHomes = [];

// exports.registeredHomes = registeredHomes;