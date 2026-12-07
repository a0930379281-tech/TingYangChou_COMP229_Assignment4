const {defineConfig}=require('@playwright/test');
module.exports=defineConfig({testDir:'./e2e',use:{baseURL:process.env.TEST_BASE_URL||'http://127.0.0.1:5173',trace:'on',video:'on',screenshot:'on'},reporter:[['html',{open:'never'}],['list']],webServer:process.env.TEST_BASE_URL?undefined:{command:'npm run dev',url:'http://127.0.0.1:5173',reuseExistingServer:true,timeout:120000}});
