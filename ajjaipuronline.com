# MAIN WEBSITE (PORT 3047)
server {
    server_name ajjaipuronline.com www.ajjaipuronline.com;

    location / {
        proxy_pass http://46.202.164.67:4173;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    # LOGIN SERVICE (PORT 4174)
    location /login {
        proxy_pass http://46.202.164.67:4173/login;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/ajjaipuronline.com/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/ajjaipuronline.com/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot


}

# ADMIN PANEL
server {
    server_name admin.ajjaipuronline.com;

    location / {
        proxy_pass http://46.202.164.67:4174/admin/login;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/ajjaipuronline.com/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/ajjaipuronline.com/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot

}


#api pannel


server {
    server_name api.ajjaipuronline.com;

    location / {
        proxy_pass http://46.202.164.67:3047;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    listen 443 ssl; # managed by Certbot
    ssl_certificate /etc/letsencrypt/live/api.ajjaipuronline.com/fullchain.pem; # managed by Certbot
    ssl_certificate_key /etc/letsencrypt/live/api.ajjaipuronline.com/privkey.pem; # managed by Certbot
    include /etc/letsencrypt/options-ssl-nginx.conf; # managed by Certbot
    ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem; # managed by Certbot

}

server {
    if ($host = www.ajjaipuronline.com) {
        return 301 https://$host$request_uri;
    } # managed by Certbot


    if ($host = ajjaipuronline.com) {
        return 301 https://$host$request_uri;
    } # managed by Certbot


    listen 80;
    server_name ajjaipuronline.com www.ajjaipuronline.com;
    return 404; # managed by Certbot




}
server {
    if ($host = admin.ajjaipuronline.com) {
        return 301 https://$host$request_uri;
    } # managed by Certbot


    listen 80;
    server_name admin.ajjaipuronline.com;
    return 404; # managed by Certbot


}


server {
    if ($host = api.ajjaipuronline.com) {
        return 301 https://$host$request_uri;
    } # managed by Certbot


    listen 80;
    server_name api.ajjaipuronline.com;
    return 404; # managed by Certbot


}
