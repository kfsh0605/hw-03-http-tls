# HW-03: HTTP + TLS з нуля (net / tls)

Реалізація HTTP-сервера на "сирих" TCP-сокетах (`net`) та HTTPS-сервера на `tls`,
без використання модулів `http`/`https`.

## Запуск

Плейн HTTP-сервер (порт 3000):

    node src/server.js

HTTPS-сервер (порт 3443), використовує ті самі key.pem/cert.pem, що згенеровані нижче:

    node src/https-server.js

## Перевірка

Головна сторінка:

    curl -sv http://localhost:3000/

Розпарсені заголовки:

    curl -s http://localhost:3000/headers -H "X-Demo: abc"

404 на неіснуючому шляху:

    curl -s -o /dev/null -w "%{http_code}\n" http://localhost:3000/nope

HTTPS (з `-k`, бо сертифікат самопідписаний):

    curl -sk -o /dev/null -w "%{http_code}\n" https://localhost:3443/

## Генерація самопідписаного сертифіката

Команда, якою згенеровано `key.pem` та `cert.pem` (лежать у корені репозиторію,
виключені з git через `.gitignore`):

    openssl req -x509 -newkey rsa:2048 -nodes -keyout key.pem -out cert.pem -days 365 \
      -subj "/CN=localhost" -addext "subjectAltName=DNS:localhost"

## Debug-сесія: openssl s_client

Команда:

    openssl s_client -connect localhost:3443 -servername localhost

Ключові рядки виводу:

    depth=0 CN=localhost
    verify error:num=18:self-signed certificate
    verify return:1
    ---
    Verify return code: 18 (self-signed certificate)

**Пояснення коду помилки:** код `18` означає, що сертифікат сервера є
самопідписаним — він не підписаний жодним довіреним центром сертифікації (CA),
тому клієнт не може побудувати ланцюг довіри до кореневого CA. Це очікувана
поведінка для локальної розробки із самопідписаним сертифікатом, а не помилка
в реалізації сервера.