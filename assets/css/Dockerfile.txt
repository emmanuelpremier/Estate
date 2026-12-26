FROM php:8.2-apache

# Copy your project files into Apache's web root
COPY . /var/www/html/

# Enable Apache mod_rewrite (handy for clean URLs & routing)
RUN a2enmod rewrite

# Set proper permissions
RUN chown -R www-data:www-data /var/www/html

EXPOSE 80