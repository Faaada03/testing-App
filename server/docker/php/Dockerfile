FROM debian:12

LABEL maintainer="Laravel"

ARG WWWGROUP=1000

WORKDIR /var/www/html

ENV DEBIAN_FRONTEND=noninteractive
ENV TZ=UTC

RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime && echo $TZ > /etc/timezone

# Install dependencies + tambah repo PHP 8.4 dari Sury (khusus Debian)
RUN apt-get update && apt-get install -y \
    curl \
    git \
    unzip \
    zip \
    gosu \
    ca-certificates \
    apt-transport-https \
    lsb-release \
    && curl -sSL https://packages.sury.org/php/README.txt | bash - \
    && apt-get update \
    && apt-get install -y \
    nginx \
    php8.4-cli \
    php8.4-fpm \
    php8.4-pgsql \
    php8.4-mbstring \
    php8.4-xml \
    php8.4-curl \
    php8.4-zip \
    php8.4-bcmath \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

RUN curl -sLS https://getcomposer.org/installer | php -- --install-dir=/usr/bin/ --filename=composer

RUN groupadd --force -g $WWWGROUP sail
RUN useradd -ms /bin/bash --no-user-group -g $WWWGROUP -u 1337 sail

COPY start-container /usr/local/bin/start-container
COPY php.ini /etc/php/8.4/cli/conf.d/99-sail.ini

RUN chmod +x /usr/local/bin/start-container

EXPOSE 80

ENTRYPOINT ["start-container"]