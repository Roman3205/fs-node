const { randomBytes, randomUUID } = require('crypto');
const fs = require('fs')
const content = fs.readFileSync('./text.txt')
console.log(content.toString('utf-8'))
const fs1 = require('fs/promises');
(async () => {
const test = await fs1.open('text.txt', 'w');
await test.write('hello');
await test.write('hello');
const stream = test.createWriteStream()
stream.write('this')
stream.write('wow')
stream.write('this')
stream.end('end')
})();

// console.log(fs.statSync('./text.txt'))
(async () => {
    const file = await fs1.open('test.txt', 'r')
    // const buff = Buffer.alloc(200)
    // const red = await file.read(buff, 0, 100, 0)
    // console.log(red.buffer.toString('utf-8'))
    const strm = file.createReadStream({highWaterMark: 1024 * 2})
    // strm.pipe(process.stdout)
    strm.on('data', (chunk) => {
        console.log(chunk.length) // in bytes
    })

})();

(async () => {
    const read = fs.createReadStream('input.txt')
    const write = fs.createWriteStream('output.txt')
    read.pipe(write)
})()

