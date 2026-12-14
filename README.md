# Mizu UI

Библиотека из десяти React-компонентов для цифрового скетчбука Mizu. TypeScript, CSS-переменные, Vite и Storybook.

[Storybook](https://manhyato.github.io/mizu-ui/) · [Лендинг](https://manhyato.github.io/mizu-web/) · [Исходники лендинга](https://github.com/Manhyato/mizu-web)

## Навигация по Storybook

- [Introduction](https://manhyato.github.io/mizu-ui/?path=/story/introduction--introduction) — установка и первый пример на React.
- [Foundations](https://manhyato.github.io/mizu-ui/?path=/story/foundations--colors) — сравнение тем, шрифты, отступы, скругления и тени.
- [Components](https://manhyato.github.io/mizu-ui/?path=/docs/mizu-button--docs) — документация свойств и состояния десяти компонентов.
- [Drawing Toolbar](https://manhyato.github.io/mizu-ui/?path=/story/examples--drawing-toolbar) — выбор инструмента, оттенка и размера с предпросмотром.
- [Export Form](https://manhyato.github.io/mizu-ui/?path=/story/examples--export-form) — проверка имени файла и скачивание образца в PNG.

На вкладке Accessibility отдельного примера можно запустить автоматическую проверку. Для ручной проверки пройдите элементы клавишей Tab, измените выбор стрелками и закройте диалог клавишей Escape.

## Локальная разработка

Node.js 22.12+ или 24, npm. Команды выполняются из корня репозитория.

```sh
npm ci
npm run storybook
```

Storybook доступен на http://localhost:6006. На панели инструментов выберите light или dark. Откройте Controls для настройки свойств, Docs для просмотра примеров и типов.

| Компонент | Что проверить |
| --- | --- |
| Button | Варианты primary, outline и ghost, размеры, загрузка |
| Input | Подпись, подсказка и ошибка |
| Switch | Управляемое состояние и блокировка |
| Card | Цвет фона, медиа и вложенный контент |
| Accordion | Одиночное и множественное раскрытие |
| Tabs | Выбор значения мышью или стрелками |
| ColorPicker | Готовые оттенки и произвольный цвет |
| Slider | Границы, значение и единицы измерения |
| Modal | Размер, открытие и закрытие по Escape |
| Navigation | Горизонтальное и вертикальное меню, мобильная версия |

## Установка из npm

В проекте с React и React DOM 19 установите [mizu-draw-ui](https://www.npmjs.com/package/mizu-draw-ui).

```sh
npm install mizu-draw-ui@1.0.0
```

## Сборка из исходников

```sh
npm run build
npm pack
npm run build-storybook
```

В dist создаются ES-модуль, типы и стили. React и React DOM 19 предоставляются приложением. Скопируйте архив в корень приложения и выполните `npm install ./mizu-draw-ui-1.0.0.tgz`.

```tsx
import { Button } from 'mizu-draw-ui'
import 'mizu-draw-ui/style.css'

export function Example() {
  return <Button variant="outline" onClick={() => alert('Привет!')}>Открыть</Button>
}
```

Чтобы сменить тему, задайте родителю data-theme="dark". Для своей палитры переопределите CSS-переменные --paper, --ink, --accent и --surface.

## Публикация

GitHub Pages обслуживает содержимое storybook-static из корня ветки gh-pages вместе с файлом .nojekyll. Для Vercel настройки сборки указаны в vercel.json. Перед публикацией пакета в реестр проверьте содержимое через `npm pack --dry-run`.
