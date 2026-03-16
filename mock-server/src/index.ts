import express from 'express'
import cors from 'cors'

const app = express();
const PORT = 4000;

app.use(cors()) // adds Access-Control-Allow-Origin: * to every response So we can make requests across different origins
app.use(express.json())

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.listen(PORT, () => {
  console.log(`Mock server running on port ${PORT}`)
})



/**
 * EXPRESS
 * Express is a web framework for Node.js. Node can handle HTTP requests 
 * on its own but the raw API is verbose and painful. Express wraps it 
 * with a clean interface for defining routes and middleware.
 */

/**
 * cors
CORS stands for Cross-Origin Resource Sharing. Browsers have a security 
rule that blocks a web page from making requests to a different domain 
than the one that served it. This is called the same-origin policy.

In your project the shell runs on localhost:3000 and the mock server 
runs on localhost:4000. Without CORS enabled, the browser would block 
every single API call from the shell to the mock server — different 
port counts as a different origin.

The cors package adds the right HTTP headers to your Express responses 
that tell the browser "this server is okay with requests from other origins."
 */