import { RegistrySchema } from "./schemas";
import { registryData } from "./data/registry-data";

const result = RegistrySchema.safeParse(registryData);

if (!result.success) {
  console.error("content validation failed:");
  for (const issue of result.error.issues) {
    console.error(`  ${issue.path.join(".")}: ${issue.message}`);
  }
  process.exit(1);
}

console.log(
  `content ok: ${result.data.incidents.length} incidents, ${result.data.lessons.length} lessons, ${result.data.exercises.length} exercises, ${result.data.chapters.length} chapters`,
);
