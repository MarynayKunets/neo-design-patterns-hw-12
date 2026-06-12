/**
 * Патерн Composite (Компоновщик)
 *
 * Блок досвіду роботи, який містить дочірні блоки проєктів
 */

import { Experience } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";
import { ProjectBlock } from "./ProjectBlock";
import { HighlightDecorator } from "../decorators/HighlightDecorator";

export class ExperienceBlock implements IBlock {
  constructor(private d: Experience[]) {}

  render(): HTMLElement {
    const container = document.createElement("section");
    container.className = "section experience";
    container.innerHTML = "<h2>Experience</h2>";

    this.d.forEach((experienceItem) => {
      const item = document.createElement("div");
      item.className = "experience-item";

      item.innerHTML = `
        <h3>
          ${experienceItem.position}
          <span>at ${experienceItem.company}</span>
          (${experienceItem.start} – ${experienceItem.end})
        </h3>
      `;

      experienceItem.projects.forEach((project) => {
        let projectBlock: IBlock = new ProjectBlock(project);

        if (project.isRecent) {
          projectBlock = new HighlightDecorator(projectBlock);
        }

        item.appendChild(projectBlock.render());
      });

      container.appendChild(item);
    });

    return container;
  }
}
