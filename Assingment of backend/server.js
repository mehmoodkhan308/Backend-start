import http from 'http'
import fs from 'fs'
const PORT = 2000


const server = http.createServer((request, response) => {
    if (request.url === '/create.user') {

        const userObj = [{
            name: 'mehmood rashid',
            email: 'khanzadarajput987@gmail.com',
            password: 5678
        }];


        fs.writeFileSync('user.data', JSON.stringify(userObj, null, 2))
        response.end('hello user created!')
    } else if

        (request.url === '/another.user') {
        const userData = JSON.parse(fs.readFileSync('user.data', 'utf-8'))

        if (userData.length === 0) {
            console.log('error');
            return

        };

        const userObj = {
            name: 'Sir jaffar aman',
            email: 'jaffaraman987@gmail.com',
            password: 5688
        }

        const exist = userData.find(
            user => user.email === userObj.email)



        if (exist) {
            response.end('user already exist');
        } else {
            userData.push(userObj)


            fs.writeFileSync
            ('user.data', JSON.stringify(userData, null, 2))


        };
        
    response.end('another user created')
    }




})

server.listen(PORT, () => console.log('server runing on PORT:2000'))