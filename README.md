# Заметки

Авторский сайт-журнал для публикации заметок по политической экономии, философии, истории и методологии.

## Возможности

- Минималистичный академический дизайн с тёплым кремовым фоном
- Шрифт Cambria — комфортное чтение длинных текстов
- Поддержка Markdown со всеми форматами: цитаты, таблицы, списки, изображения
- Поддержка формул LaTeX (KaTeX)
- Рубрики и архив публикаций
- Адаптивная вёрстка для мобильных устройств
- Автоматическая публикация через GitHub Actions

## Быстрый старт

### Установка

```powershell
npm install
```

### Локальная разработка

```powershell
npm run dev
```

Сайт откроется на `http://localhost:4321`.

### Сборка

```powershell
npm run build
```

### Предпросмотр сборки

```powershell
npm run preview
```

## Добавление новой статьи

1. Создайте файл `.md` в папке `src/content/articles/`
2. Или скопируйте демо-статью и измените содержимое:

```powershell
Copy-Item src\content\articles\smith-political-economy.md src\content\articles\novaia-state.md
```

### Метаданные (frontmatter)

Каждая статья начинается с блока между тройными тире:

```yaml
---
title: 'Название статьи'
date: 2026-12-01
category: 'Политическая экономия'
description: 'Краткое описание для списка статей'
tags: [тег1, тег2]
readTime: '5 мин'
draft: false
---
```

**Обязательные поля:** `title`, `date`, `category`, `description`

**Необязательные:** `tags`, `readTime`, `draft` (установите `true`, чтобы скрыть из публичного доступа).

### Доступные рубрики

- Политическая экономия
- Философия
- История
- Методология

Новые рубрики можно добавить, отредактировав массив `categoriesInfo` в файле `src/pages/rubriki/index.astro`.

## Изображения

Помещайте изображения в `public/images/`:

```markdown
![Подпись к изображению](/images/foto.png)
```

## Структура проекта

```
├── .github/workflows/deploy.yml   # GitHub Actions для автоматической публикации
├── public/                        # Статические файлы (изображения, favicon)
│   ├── images/                    # Картинки для статей
│   └── favicon.svg
├── src/
│   ├── components/                # Компоненты: Header, Footer, Sidebar
│   ├── content/
│   │   ├── config.ts              # Конфиг Content Collections
│   │   └── articles/              # Статьи в формате Markdown
│   ├── layouts/                   # Шаблоны страниц (Layout.astro)
│   ├── pages/                     # Страницы сайта
│   │   ├── index.astro            # Главная
│   │   ├── arkhiv.astro           # Архив всех публикаций
│   │   ├── o-sajte.astro          # Страница «О сайте»
│   │   ├── rubriki/               # Страницы рубрик
│   │   └── zametki/               # Страницы статей
│   ├── styles/
│   │   └── globals.css            # Глобальные стили
│   └── lib/
│       └── utils.ts               # Вспомогательные утилиты
├── astro.config.mjs               # Конфиг Astro
├── package.json
└── tsconfig.json
```

## Публикация на GitHub Pages

Сайт настроен на автоматическую публикацию при каждом push в ветку `main`.

### Шаг 1: Настройка GitHub Pages

1. Откройте настройки репозитория → **Pages**
2. Выберите источник: **GitHub Actions**
3. Убедитесь, что workflow `.github/workflows/deploy.yml` существует

### Шаг 2: Подключение домена .ru

В настройках репозитория → **Pages** → добавьте свой домен в поле **Custom domain**.

После подключения:

1. Добавьте DNS-запись CNAME, указывающую на `<username>.github.io`
2. Дождитесь подтверждения домена (GitHub автоматически настроит HTTPS)

### Ручная публикация

```powershell
git add --all
git commit -m "Добавлена новая статья"
git push origin main
```

После push-а GitHub Actions автоматически соберёт и опубликует сайт.

## Технологии

- **[Astro 5](https://astro.build)** — статический генератор сайтов
- **Content Collections** — типобезопасные Markdown-статьи
- **KaTeX** — рендеринг математических формул
- **GFM** — таблицы и галочки через Markdown
- **GitHub Actions** — CI/CD-деплой
- **CSS без JS** — все стили чистый CSS
