import { ResumeImporter } from "../importer/ResumeImporter";

/**
 * Патерн Facade (Фасад)
 *
 * ResumePage є єдиною точкою входу:
 * завантажує JSON, створює імпортер і запускає генерацію резюме.
 */
export class ResumePage {
  async init(jsonPath: string): Promise<void> {
    const data = await this.fetchData(jsonPath);
    const importer = new ResumeImporter(data);

    importer.import();
  }

  private async fetchData(path: string): Promise<unknown> {
    const response = await fetch(path);

    if (!response.ok) {
      throw new Error(`Не вдалося завантажити файл: ${path}`);
    }

    return response.json();
  }
}
