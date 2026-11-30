### Day 4 — Nginx, PM2, HTTPS and Database Backups

## Topics Covered

- Application deployment.
- Nginx web server.
- Reverse proxy.
- PM2 process management.
- Docker restart policies.
- HTTPS.
- SSL/TLS certificates.
- Let's Encrypt.
- Certbot.
- PostgreSQL backups.
- Cron scheduling.

## Important Definitions

- **Deployment:** Making an application available on a server.
- **Nginx:** A web server that can also work as a reverse proxy.
- **Reverse Proxy:** Receives user requests and forwards them to backend applications.
- **PM2:** A process manager for Node.js applications.
- **Process:** A running instance of a program.
- **Restart Policy:** Defines when a container should restart.
- **HTTPS:** Secure HTTP communication.
- **TLS:** Protocol that encrypts network communication.
- **Certificate:** Proves a website's identity.
- **Let's Encrypt:** A free certificate authority.
- **Certbot:** A tool for obtaining and renewing certificates.
- **Database Backup:** A copy of database information for recovery.
- **pg_dump:** PostgreSQL utility for creating database backups.
- **Cron:** Linux service for scheduling automatic tasks.

## Install Nginx

```bash
sudo apt update
sudo apt install nginx
sudo systemctl status nginx
sudo systemctl enable nginx
sudo ufw allow 'Nginx Full'
```

```

```
