const Favourite = require('../models/Favourite');
const Home = require('../models/Home');

exports.getIndex = (req, res, next) => {
    Home.fetchAll(registeredHomes => {
    res.render('store/index', { homes: registeredHomes, 
    pageTitle: "tumhara airbnb"});
});
};


exports.getHomes = (req, res, next) => {
    Home.fetchAll(registeredHomes => {
    res.render("store/homes", { homes: registeredHomes,
    pageTitle: "tumhara airbnb"});
});
};



exports.getFavourites = (req, res, next) => {
    Favourites.fetchAll(favoutriteIds => {
    Home.fetchAll(registeredHomes => {
    const favouriteHomes = registeredHomes.filter(home => favouriteIds.includes
        (home.id));
    res.render("store/favourites", { homes: registeredHomes, pageTitle:"Favourties"});
});
});
};   


exports.PostAddFavourites = (req, res, next) => {
   const homeId = req.body.id;
   this.getFavourites.addToFavourites(homeId, error => {
    if (error) {
        console.log("Error while adding to favourites", error);
    }
    res.redirect("/favourites");
   })
};

exports.postRemoveFavourite = (req, res, next) =>{
    const homeId = req.params.homeId;
    Favourite.deleteById(homeId, error => {
        if (error) {
            console.log('Error while remove from favourite', error);
        }
    })
    console.log("came to remove favourites for", homeId);
      res.redirect("/favourites");
}



exports.getHomesDetails = (req, res, next) => {
    const homeId = req.params.homeId;
    Home.findById(homeId, home =>{
        if (!home) {
            console.log("Home not Found");
            return res.redirect("/homes");
        } 

    res.render("store/home-detail", { home: home,  pageTitle: "Home Detail"});
});
}

