# Deploiement GCP (resume des slides 249-265)

## 1) VM GCP
- Creer une VM Compute Engine (Ubuntu 20.04/22.04).
- Ouvrir les regles pare-feu HTTP/HTTPS.
- Se connecter en SSH.

## 2) Installer Node.js et npm
```bash
sudo apt-get update
sudo apt-get install -y ca-certificates curl gnupg
sudo mkdir -p /etc/apt/keyrings
curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | sudo gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg
echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_20.x nodistro main" | sudo tee /etc/apt/sources.list.d/nodesource.list
sudo apt-get update
sudo apt-get install -y nodejs unzip
node -v
npm -v
```

## 3) Installer MariaDB
```bash
sudo apt-get install -y mariadb-server
sudo systemctl start mariadb
sudo systemctl enable mariadb
sudo mysql_secure_installation
```

### Creer la base et l'utilisateur
```sql
sudo mariadb
CREATE DATABASE IF NOT EXISTS pokedex;
CREATE USER IF NOT EXISTS 'api_user'@'localhost' IDENTIFIED BY 'change_me';
GRANT ALL PRIVILEGES ON pokedex.* TO 'api_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 4) Transferer le projet
- Soit `git clone`, soit upload zip puis `unzip`.
- Exemple:
```bash
cd /var/www
sudo mkdir -p pokemon-api
sudo chown -R $USER:$USER pokemon-api
cd pokemon-api
```

## 5) Variables d'environnement
```bash
cp .env.example .env
```

Adapter `.env` pour la VM:
```env
NODE_ENV=production
PORT=3000
CORS_ORIGIN=*
DB_HOST=127.0.0.1
DB_PORT=3306
DB_NAME=pokedex
DB_USER=api_user
DB_PASSWORD=change_me
DB_FORCE_SYNC=false
DB_SEED_DATA=true
SEED_USER_NAME=pikachu
SEED_USER_PASSWORD=pikachu
```

## 6) Installer dependances et lancer l'API
```bash
npm install
npm run dev
```

## 7) Apache reverse proxy (80 -> 3000)
```bash
sudo apt-get install -y apache2
sudo a2enmod proxy proxy_http rewrite headers
sudo systemctl restart apache2
```

Configurer `/etc/apache2/sites-available/000-default.conf`:
```apacheconf
<VirtualHost *:80>
  ServerAdmin webmaster@localhost

  ProxyPreserveHost On
  ProxyPass / http://127.0.0.1:3000/
  ProxyPassReverse / http://127.0.0.1:3000/

  ErrorLog ${APACHE_LOG_DIR}/error.log
  CustomLog ${APACHE_LOG_DIR}/access.log combined
</VirtualHost>
```

Puis:
```bash
sudo systemctl restart apache2
```

## 8) PM2 (au lieu de nodemon en prod)
```bash
sudo npm install -g pm2
cd /var/www/pokemon-api
npm run pm2:start
pm2 list
pm2 logs pokemon-api
pm2 save
pm2 startup
```

## 9) Test rapide API
- `POST /api/login` avec `pikachu/pikachu`
- recuperer le `token`
- `GET /api/pokemons` avec header `Authorization: Bearer <token>`
