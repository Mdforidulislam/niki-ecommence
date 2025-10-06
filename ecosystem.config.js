module.exports = {
    apps: [
        {
            name: 'nikipal-server',
            script: './dist/server.js',
            args: 'start',
            env: {
                NODE_ENV: 'production',
            },
        },
    ],
};
