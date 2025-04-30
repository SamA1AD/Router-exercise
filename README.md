# React Routing and Styling

For this activity, you will fulfill the following requirements:

## FIRST STEP:
Fork & clone this repository

## First Steps after Cloning
- `cd` into the repository folder and run `ls -a`. You should see `assets`, `server`, and `images` directories, as well as this README.md.
- Open a new terminal tab within VS Code and `cd` into the `server` directory. Run `npm install` then `npm start` to spin up the server on port __3001__. This server will provide data based on the endpoint you send a request to. This server will be used as your API for the application you are going to build. 
- The __images__ in the assets folder are there as as a reference for creating your application. They are used in the ReadME as well. 
- The __images__ in the images directory are a part of your API. The image directory needs to be moved to `server/public` folder allowing them to be accessible publically. Skipping this step, and then using **live share**, will cause the images not to appear. 


## Spin up your API Server

- Create a new React application called `client` using __Vite__ by running `npm create vite` and then follow prompts in terminal.
    - `cd` into the new `client` directory and run the command `npm install react-router-dom styled-components`.
    - Run `npm run dev` to start the React server. Navigate to the URL provided by VITE.

## Project Specs

You will create the application following the instructions below:
* Recreate the images using hook based React components styled using the `styled-components` styling library.
* The main store page displaying all wallets should be displayed when visiting the `/` route.
    * The images for the wallets are contained within the `/images` directory
* Upon clicking a wallet, the user should be routed to a `/id/{idnumber}` page that will display the detailed specifications of the wallet.
* On the detailed view route, when the user clicks on one of the smaller images on the right hand side, the main image should switch to reflect the change, and the clicked small image should be highlighted.

### Server API Endpoints

* `GET` `http://localhost:3001/` returns an object with property `wallets` that is an array of wallet objects. This endpoint will give you all the information you need to complete this workshop. You just need to dig into the object it returns.

### More Information

- References to learn more about static image hosting
- [Vite Static Assets](https://vite.dev/guide/assets)
- [Express Static Assets](https://expressjs.com/en/starter/static-files.html)
- [Handling Images and Assets in React.js](https://medium.com/@finnkumar6/handling-images-and-assets-in-react-js-af163d91968c)

## Stretch Goals
- Implement the ability to add wallets to a shopping cart
- Implement a checkout process with validated text fields that prevent users from continuing to the next page until all text fields are filled correctly
- Implement a mock confirmation page that displays submitted user shipping info and order confirmation

### Reference images

![bottega-home](/assets/bottega-react-home.png)
![bottega-item](/assets/bottega-react-item.png)
![walletgif](/assets/walletgif.gif)
