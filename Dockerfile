FROM nginx:alpine

# Website ki files nginx ke folder mein copy karein
COPY index.html style.css app.js /usr/share/nginx/html/

EXPOSE 80
