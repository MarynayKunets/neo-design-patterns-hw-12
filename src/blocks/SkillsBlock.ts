/**
 * Блок відображення навичок резюме
 */

import { Skills } from "../models/ResumeModel";
import { IBlock } from "./BlockFactory";

export class SkillsBlock implements IBlock {
  constructor(private d: Skills) {}

  render(): HTMLElement {
    const sec = document.createElement("section");
    sec.className = "section skills";
    sec.innerHTML = "<h2>Skills</h2>";

    const list = document.createElement("ul");
    list.className = "skills-list";

    Object.entries(this.d).forEach(([category, skills]) => {
      const item = document.createElement("li");

      item.innerHTML = `
        <strong>${category}:</strong>
        ${(skills as string[]).join(", ")}
      `;

      list.appendChild(item);
    });

    sec.appendChild(list);

    return sec;
  }
}
