module.exports = {
  apps: [
    {
      name: 'rainbow-paints',
      script: './build/server.cjs',
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
  ],
};
