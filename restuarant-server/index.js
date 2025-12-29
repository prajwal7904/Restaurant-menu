// import json server
const jsonserver = require('json-server');


// create server
const server = jsonserver.create()

// set up path for db,json file
const router = jsonserver.router('db.json')

// use middleware

const middleware = jsonserver.defaults()

// setup port
const port= process.env.PORT || 4000

// use in server
server.use(middleware)
server.use(router)
// to run port
server.listen(port,()=>{
    console.log(`json server started at port ${port}`);
    
})



