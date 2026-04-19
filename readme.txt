Setup for backend
    Created Backend folder and ran "npm init -y" to initialize a new project.
    Then installed the following dependencies:
    -express , nodemon ,bcryptjs, mongoose ,cookie-parser and dotenv.
    then created a src/server.js to initialize the server.
    also added .env file to add the environment variables.
    created folders with proper naming structure.
    created a mongo atlas cluster and added the connection string in .env file.
    updated package.json to add "nodemon" commands to run server as well as changed type to module instead of commonjs

setup for frontend
    created a project using vite with "npm create vite@latest app-name

question 5
    -added a userController.js to perform CRUD operations on users collection.
    -created a userRouter.js and added the routes for user controller.
    -verified each route using ThunderClient.
    -In user model added userSchema.pre() to hash password using bcryptjs before saving it in database. this is efficient because we don't have to do hashing every time when we create/update a user.
    -added db.js to hold the connection configuration to mongo atlas.
    -app.use(express.json()) to parse the request json.
    -req.params.id to get the id of the user from url and pass it to controller function.
    -created a User model with name, email and password
    routes:
     get /api/user
     post /api/user
     get /api/user/:id
     put /api/user/:id
     delete /api/user/:id

question 6
    -installed jsonwebtoken package for authentication and authorization.
    -create utils/generateToken.js to generate token using jwt.sign() method.
    -created authController.js to handle all the authentication related register, login,logout and getprofile routes.
    -created auth.js middleware to protect the route by checking if user is logged
    -we used protect in getprofile route so that only authorized ie loggedin user can access this route. 
    -after register or login we sent the token as a cookie with name "token".
    -in usermodel we added comparepassword() method to check password entered by user and hashed password stored in database.
    routes:
    post /api/auth/login
    post /api/auth/register
    post /api/auth/logout
    get /api/user/me


question 3
    - I fetched the UVindex data from "https://currentuvindex.com/api/v1/uvi?latitude=40.6943&longitude=-73.9249"
    - displayed the data in a table of 10 with pagination
    - used useEffect() to fetch the data from the api using "axios".
    - used useState() hook to store the fetched data.
    - used axios.get() method to make get request to
    - use [loading,setLoading] useState hook to maintain loading state while fetching data.
    - initialized the page size=10, calculated no of pages by dividing total response by the pagesize.
    - used a variable start to index the starting page to 0 for displaying first page (index 0)
    - current data extracts the data for that page and displays it.
    - used map() to iterate over the data array and display each item in a table row.
    - used new Date(item.time).toLocaleString() to display date and time in a readable format.
    - added  button next & prev to scroll through the pages with onClick adding or decreasing the page by 1

question 9
    - installed react-router and wrapped App() in main.jsx using BrowserRouter.
    -defined Routes, Route in App.jsx for routing.
    - created About.jsx, Productdetail.jsx, Homepage.jsx components.


Question 15
    - created frontend and backend folders for fullstack app.
    - backend will contain the backend logics. added multiple folders to segregate the logics and added .env to add global variables.