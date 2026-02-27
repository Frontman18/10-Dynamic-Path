* Adding Feature Skeleton---

1. Rename the add-home.ejs to edit-home.ejs
2. Fix it’s usage in the add-home controller.
3. Change the path of edit button everywhere.
4. Add a new router for GET /edit-home/:home-id
5. Add a new controller method in host controller, optionally logging
query param of editing=true, while passing editing flag to view

* Showing Existing Data--

1. Change the controller to now fetch the home details, if not found
redirect to /host/host-home-list otherwise passing the data to view.
2. Change the edit-home.ejs to show dynamic content based on values:
a. Different submit path.
b. Different button text.
c. Pre-filled values if present

* Handing Edit Reque--

1. Add a router for POST /edit-home
2. Add a controller for /edit-home, which creates a home model object
and saves it, before redirecting to /host/host-home-list
3. Add hidden id input field in the edit-home.ejs to get the id as part of
POST request.
4. Change the save method in Mothod to handle creation of new as well
as updation of existing Home.


* Adding Delete Feature --

1. Surround the delete button with a form that submits to path
/host/delete-home/:homeId
2. Add a route in the host routes.
3. Add a static delete method to the Home model that takes an id and deletes
the home.
4. Add a method in host controller to handle the request, delete the home and
redirect to /host/host-homes-list page.
5. Pending: deleted homes might still be in favourites list.
