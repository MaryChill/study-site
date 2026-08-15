import { topicsItem } from '@/shared/types/types';

export const topics: topicsItem[] = [
  {
    name: 'Transport',
    id: 'abd77864-fb28-4284-9818-cd2bf00b2e46',
    items: [
      'WebSocket',
      'REST API',
      'Server-Sent Events (SSE)',
      'HTTP (in browser)',
    ],
  },
  {
    name: 'DevOps',
    id: 'e07a9885-166c-4076-bbd4-89b27113ff11',
    items: ['Docker', 'Nginx', 'k8s', 'CI/CD', 'Git'],
  },
  {
    name: 'Frontend',
    id: 'ce1a819f-e187-4469-aff1-8fdf4ce574d1',
    items: ['Animations', 'SPA', 'FSD', 'TS', 'JS'],
  },
  {
    name: 'Backend',
    id: 'e4a94e13-c10e-4db1-ac10-bdc8de376e10',
    items: ['Express', 'Node.js', 'GraphQL'],
  },
  {
    name: 'Design',
    id: '001de3e0-943c-4c2c-90f9-619b2ac18e94',
    items: ['Figma', 'UX/UI', 'UX Principles'],
  },
  {
    name: 'Environment',
    id: '1cbefbfd-9539-4abd-8d8f-c1ea95cb821d',
    items: [
      'Browser internals (Event Loop, HTTP)',
      'Package Managers',
      'Performance in the Browser',
    ],
  },
  {
    name: 'Libraries & Tools',
    id: '81b1a45c-b3b4-43a3-9645-41a8c41c53ea',
    items: [
      'Webpak',
      'Rspac',
      'Vite',
      'Babel',
      'Parcel',
      'Prettier',
      'Husky',
      'Redis',
      'DataBase (SQL/NoSQL)',
    ],
  },
  {
    name: 'Architecture',
    id: '87effba3-70df-42e7-ba9f-f52b40015327',
    items: [
      'Microfrontends',
      'Module Federation',
      'SystemJS',
      'BFF',
      'Principles of BI Systems Architecture',
      'Frontend Development Patterns',
    ],
  },
  {
    name: 'Algorithms',
    id: 'f0ff3695-b0a9-4a4d-b078-f2a96f1a34f3',
    items: ['Data Structures', 'Sorting', 'Searching', 'Big O Notation'],
  },
];

export const db = {
  nginx:
    '<div style="margin: 20px; padding: 20px; border-radius: 20px; background-color: #f1ddff;">' +
    '        <h2 style="margin-left: 20px">Nginx</h2>' +
    '        <div style="display: flex; gap: 10px; flex-direction: column">' +
    '            <div style="margin: 10px; padding: 20px;' +
    '                 background-color: #ffccf2; border-radius: 20px;">' +
    '                <h4>nginx.conf</h4>' +
    '                <p>основной конфигурационный файл веб-сервера Nginx. Он определяет глобальные настройки, поведение сервера, обработку запросов и виртуальные хосты.<br/> Файл структурирован по блокам (контекстам): основной (глобальные параметры), events (события), http (HTTP-настройки), server (виртуальные серверы) и location (обработка URI).</p>' +
    '                <p>Файл делится на блоки с директивами в фигурных скобках. Директивы — это команды вида имя значение;. Nginx читает их сверху вниз, поддерживает include для подключения других файлов.</p>' +
    '                <b>Ключевые директивы</b>' +
    '                <ul style="list-style-type: none; padding-left: 5px;">' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> user</b> Указывает пользователя (например, www-data или nginx) для worker-процессов — для безопасности и прав доступа</li>' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> worker_processes</b> Количество процессов-рабочих (обычно auto)</li>' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> worker_connections</b> Макс. одновременных соединений на worker</li>' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> error_log и access_log</b> Пути к логам ошибок и доступа</li>' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> include</b> Подключает файлы (например, conf.d/*.conf)</li>' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> sendfile on</b> Включает kernel sendfile()</li>' +
    '                </ul>' +
    '                <b>Блоки и их назначение</b>' +
    '                <ul style="list-style-type: none; padding-left: 5px;">' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> events</b> Настройки событий</li>' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> http</b> Глобальные HTTP-параметры</li>' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> server</b> Виртуальный хост</li>' +
    '                    <li><span style="font-size: 18px; font-weight: bold">&#9825;</span><b> location</b> Обработка URI</li>' +
    '                </ul>' +
    '                <b>example</b>' +
    '                <pre>' +
    '                    <code>' +
    'http {' +
    '        upstream backendapp {                            <span style="color: #5e5e5e">Блок upstream определяет группу серверов для проксирования</span>' +
    '<span style="color: #5e5e5e">#       hash $request_uri consistent;                    хэширование по URI запроса с consistent hashing (равномерное распределение при добавлении/удалении серверов)</span>' +
    '<span style="color: #5e5e5e">#       ip_hash;                                         "липкие" сессии: клиент всегда попадает на тот же сервер по IP</span>' +
    '<span style="color: #5e5e5e">#       least_conn;                                      выбор сервера с наименьшим числом активных соединений</span>' +
    '        server backendapp1:8090;<span style="color: #5e5e5e"> #weight=10;             вес сервера для взвешенного распределения (в 10 раз больше трафика).</span>' +
    '        server backendapp2:8090;' +
    '        server backendapp3:8090;' +
    '        server backendapp4:8090;' +
    '        server backendapp5:8090;' +
    '    }' +
    '    server {' +
    '        listen 8080;                                     <span style="color: #5e5e5e">виртуальный сервер, слушает на порту 8080</span>' +
    '            location / {                                 <span style="color: #5e5e5e">все запросы (/) проксирует на upstream backendapp</span>' +
    '            proxy_pass http://backendapp/;' +
    '        }' +
    '    }' +
    '}' +
    'events {}' +
    '                    </code>' +
    '                </pre>' +
    '<!--                <p><b>hi</b> example</p>-->' +
    '            </div>' +
    '            <div style="margin: 10px; padding: 20px;' +
    '                 background-color: #ffccf2; border-radius: 20px;">' +
    '                <h4>Балансировка нагрузки</h4>' +
    '                <p><b>Round Robin</b> база (пускать по кругу)</p>' +
    '                <p><b>Weighted Round Robin</b> подсветка более мощных/быстрых серверов (weight=10)</p>' +
    '                <p><b>Least Connection</b> запросы обрабатываются с разной продолжительностью и интенсивностью</p>' +
    '                <p><b>IP Hash</b> привязка клиента к серверу (ip_hash)</p>' +
    '                <p><b>Hash</b> гибкое распрелеление запросов</p>' +
    '            </div>' +
    '        </div>',
};
