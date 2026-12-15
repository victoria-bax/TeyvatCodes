# Teyvat Codes

[English](#english) · [Русский](#русский)

## English

Teyvat Codes is a mobile app for Genshin Impact players who want to find new promo codes and keep track of the ones they’ve already used. It’s being built for Android and iOS with React Native, Expo and TypeScript.

**Project status** — The app displays sample promo codes. You can mark each code as redeemed and undo the mark. Marks reset when you restart the app.

[Learning plan and progress (in Russian)](./LEARNING_PLAN.md)

### First release

- Fetch promo codes from an API and show rewards and expiration dates when available.
- Filter codes by status — available, redeemed or expired.
- Copy a code and open the official Genshin Impact redemption page.
- Mark a code as redeemed and save that choice on the device so it’s still there next time.

### Run locally

With Node.js and npm installed, run these commands from the project directory.

```sh
npm ci
npm start
```

---

## Русский

Teyvat Codes — мобильное приложение для игроков в Genshin Impact. Оно поможет находить новые промокоды и помнить, какие из них вы уже активировали. Приложение разрабатывается для Android и iOS на React Native, Expo и TypeScript.

**Статус проекта** — Приложение показывает тестовые промокоды. Каждый код можно отметить как активированный и снять отметку. При перезапуске приложения отметки сбрасываются.

[План обучения и прогресс](./LEARNING_PLAN.md)

### Первая версия

- Загружать промокоды через API и показывать награды и сроки действия, если они известны.
- Фильтровать промокоды по статусу — доступные, активированные или просроченные.
- Копировать промокод и открывать официальную страницу активации Genshin Impact.
- Отмечать использованные промокоды. Отметки сохранятся на устройстве и после перезапуска приложения.

### Локальный запуск

Установите Node.js и npm, затем выполните команды в папке проекта.

```sh
npm ci
npm start
```
