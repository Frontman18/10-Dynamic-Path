const fs = require('fs');
const path = require('path');
const rootDir = require('../util/path-util');
const { data } = require('autoprefixer');
const { register, registerHooks } = require('module');
const FavouriteFilePath = path.join(rootDir, 'data', 'Favourite.json');

module.exports = class Favourite {
  
    static fetchAll(callback){
        fs.readFile(FavouriteFilePath, (err, data) => {
            if (err){
                callback([]);
            }else{
            callback(JSON.parse(data));
            }
        })
    }

    static addFavourites(homeId, callback){
         Favourite.fetchAll(favouriteIds => {
            registeredHomes.push(homeId);
        fs.writeFile(favouriteFilePath, JSON.stringify(registerHomes), callback);
       })
}
}









    



// const registeredHomes = [];

// exports.registeredHomes = registeredHomes;