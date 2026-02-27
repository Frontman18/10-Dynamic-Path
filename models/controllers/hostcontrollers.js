const Home = require('../models/Home');

exports.getAddHome = (req, res, next) => {
    res.render("host/edit-home", {editing: false, pageTitle: 'Host your Home'});
};

exports.getAddHome = (req, res, next) => {
    const homeId = req.param.homeId;
    const editing = req.query.editing === 'true';
    Home.findById(homeId, home =>{
      if (!home) {
        console.log("Home no found for Editing");
        return res.redirect("/host/host-homes");
      }


    newHome.findById(homeId, home =>{
      if (!home) {
        console.log("Editing flage not set Properly");
        return res.redirect("/host/host-homes");
      }
    });
  
    console.log(homeId, editing, home);
    res.render("host/add-home", {
    home: home, 
    editing: editing,
    pageTitile: "Edit your Home",
});
});
};

exports.PostEditHome = (req, res, next) => {
  const {id, houseName, price, location, rating, photoUrl} = req.body;
  const newHome = new Home(houseName, price, location, rating, photoUrl);
  newHome.id = id;
    if (!home) {
        console.log("Error while updating home", error);
    }else{
         res.redirect("/host/host-homes");
      }
    };



exports.postAddHome =(req, res, next) => {
  const {houseName, price, location, rating, photoUrl} = req.body;
  const newHome = new Home(houseName, price, location, rating, photoUrl);
  newHome.id = id;


  newHome.save(error => {
    if (error){
      res.redirect('/')
    } else {
  res.render("host/home-added",  {pageTitle: 'Home Hosted'});
}
  });
}
exports.postDeleteHome = (req, res, next) => {
  const homeId = res.params.homeId;
  console.log("Came to delete ", homesId);
  home.deleteById(homeId, error => {
    console.log("Error occured while deleting home: ", error);
  })
}

  exports.getHostHomes = (req, res, next) =>{
   Home.fetchAll(registeredHomes => {
    res.render("host/host-homes", { homes: registeredHomes,
    pageTitle: "Host Homes"});
});
};
