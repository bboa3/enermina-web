// O pm2 serve a pasta out/, gerada por `yarn build`. O nginx encaminha o domínio para esta porta.
module.exports = {
  apps: [
    {
      name: 'enermina-web',
      cwd: __dirname,
      script: 'node_modules/serve/build/main.js',
      args: 'out -l tcp://127.0.0.1:3010 --no-clipboard',
    },
  ],
};
