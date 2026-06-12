/**
 * Конкретна реалізація імпортера резюме
 * Наслідується від AbstractImporter і реалізує абстрактні методи
 */

import { AbstractImporter } from "./AbstractImporter";
import { ResumeModel } from "../models/ResumeModel";
import { BlockFactory, BlockType } from "../blocks/BlockFactory";

export class ResumeImporter extends AbstractImporter<ResumeModel> {
  protected validate(): void {
    if (!this.raw || typeof this.raw !== "object") {
      throw new Error("Неприпустимий формат JSON");
    }

    const data = this.raw as Partial<ResumeModel>;

    const requiredFields: (keyof ResumeModel)[] = [
      "header",
      "summary",
      "experience",
      "education",
      "skills",
    ];

    requiredFields.forEach((field) => {
      if (!data[field]) {
        throw new Error(`Відсутній обов'язковий блок: ${field}`);
      }
    });
  }

  protected map(): ResumeModel {
    return this.raw as ResumeModel;
  }

  protected render(model: ResumeModel): void {
    const root = document.getElementById("resume-content");

    if (!root) {
      throw new Error("Елемент #resume-content не знайдено");
    }

    root.innerHTML = "";

    const factory = new BlockFactory();

    const blockTypes: BlockType[] = [
      "header",
      "summary",
      "experience",
      "education",
      "skills",
    ];

    blockTypes.forEach((type) => {
      const block = factory.createBlock(type, model);
      root.appendChild(block.render());
    });
  }
}
