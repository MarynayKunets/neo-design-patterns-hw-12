# neo-design-patterns-hw-12

# Домашка - Фінальний проєкт

# Генератор резюме з JSON-опису

## Опис проєкту

Цей проєкт реалізує генератор резюме, який будує HTML-сторінку на основі єдиного джерела даних — файлу `resume.json`.

У проєкті використано п'ять патернів проєктування:

- Facade
- Template Method
- Factory Method
- Composite
- Decorator

Проєкти з прапорцем `"isRecent": true` автоматично підсвічуються червоним кольором.

## Структура проєкту

```txt
/
├── index.html
├── resume.json
├── vite.config.js
├── tsconfig.json
└── src/
    ├── styles.css
    ├── facade/
    │   └── ResumePage.ts
    ├── importer/
    │   ├── AbstractImporter.ts
    │   └── ResumeImporter.ts
    ├── blocks/
    │   ├── BlockFactory.ts
    │   ├── HeaderBlock.ts
    │   ├── SummaryBlock.ts
    │   ├── ExperienceBlock.ts
    │   ├── ProjectBlock.ts
    │   ├── EducationBlock.ts
    │   └── SkillsBlock.ts
    ├── decorators/
    │   └── HighlightDecorator.ts
    ├── models/
    │   └── ResumeModel.ts
    └── main.ts
```
