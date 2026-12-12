import {defineConfig} from 'vite';
import {courses} from './src/courses';
export default defineConfig({plugins:[{name:'mock-api',configureServer(server){server.middlewares.use('/api/courses',(_req,res)=>{res.setHeader('Content-Type','application/json');res.end(JSON.stringify(courses));});}}]});
