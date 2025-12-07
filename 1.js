const fs = require('fs');

function read()
{
    return new Promise(function(ond){
        fs.readFile("a.txt","utf-8",function(err,data){
            ond(data);
        })
    })
}

function ond(data){
    console.log(data);
}

read().then(ond);