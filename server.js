import http from 'http';
const PORT = 6166;
const obj={
    name:"Noor Rahman",
    Age:"22",
    Address:"Peshawar"
}
const server= http.createServer((request, response)=>{
    response.end('hello from the server side...')
});
server.listen(PORT ,()=>{
    console.log("server is running on port 6166")
})