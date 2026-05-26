module.exports = {
  apps: [
    {
      name: 'lamarporselentezgah',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3003',
      cwd: '/root/lamarporselentezgah',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      env: {
        NODE_ENV: 'production',
        PORT: 3003,
      },
    },
  ],
};
