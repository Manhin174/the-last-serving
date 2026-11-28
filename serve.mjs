// Preview only the game's static tree; review materials never share the web root.
import {createServer} from 'node:http';
import {readFile,realpath,stat} from 'node:fs/promises';
import {join,sep,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=await realpath(fileURLToPath(new URL('./game',import.meta.url)));
const mime={'.mjs':'text/javascript','.js':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8'};
const server=createServer(async(req,res)=>{try{if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405).end();return}
 const name=decodeURIComponent(new URL(req.url,'http://localhost').pathname);const file=await realpath(join(root,name==='/'?'index.html':name));if(!file.startsWith(root+sep)||!(await stat(file)).isFile()){res.writeHead(404).end();return}const data=await readFile(file);res.writeHead(200,{'content-type':mime[extname(file)]??'application/octet-stream','cache-control':'no-store','content-length':data.length});res.end(req.method==='HEAD'?undefined:data)}catch{res.writeHead(404).end()}});
const port=Number(process.argv[2]??8617);if(!Number.isInteger(port)||port<1||port>65535)throw Error('Port must be 1..65535');server.listen(port,'127.0.0.1',()=>console.log('The Last Serving: http://127.0.0.1:'+port+'/'));
