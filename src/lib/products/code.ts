const IMPORT_LINE = /^\s*import\s[^\n]*$/gm;
const EXPORT_DECL = /^export\s+(?=(?:async\s+)?function\b|const\b|let\b|class\b)/gm;

export function moduleBody(source: string, exportNames: string[]) {
  const body = source.replace(IMPORT_LINE, "").replace(EXPORT_DECL, "");
  return `"use strict";\n${body}\nreturn { ${exportNames.join(", ")} };`;
}

export class CompileError extends Error {}

type ModuleFactory = () => unknown;

function createModuleFactory(body: string): ModuleFactory {
  // Product-lab sandbox: compile learner/source modules in-process.
  const factory: unknown = new Function(body);
  if (typeof factory !== "function") {
    throw new CompileError("Module factory is not callable.");
  }
  return factory as ModuleFactory;
}

export function compileModule<T extends Record<string, unknown>>(
  source: string,
  exportNames: Array<keyof T & string>,
): T {
  let mod: unknown;
  try {
    mod = createModuleFactory(moduleBody(source, exportNames))();
  } catch (error) {
    throw new CompileError(error instanceof Error ? error.message : String(error));
  }
  if (!mod || typeof mod !== "object") {
    throw new CompileError("Module did not return an object.");
  }
  const record = mod as Record<string, unknown>;
  for (const name of exportNames) {
    if (typeof record[name] !== "function") {
      throw new CompileError(`${name} must be exported as a function.`);
    }
  }
  return record as T;
}

export type TestRow = { title: string; passed: boolean; detail: string };

export type CheckRun = {
  compileError?: string;
  results: TestRow[];
  replay?: { outputs: unknown[]; errors: string[] };
};

export function runChecks(input: {
  source: string;
  exportNames: string[];
  testSource: string;
  replay?: { fn: string; inputs: unknown[][] };
}): Promise<CheckRun> {
  return new Promise((resolve) => {
    let worker: Worker;
    try {
      worker = new Worker("/workers/product-checks.js");
    } catch {
      resolve({ compileError: "This browser could not start the test runner.", results: [] });
      return;
    }
    const timer = setTimeout(() => {
      worker.terminate();
      resolve({
        compileError:
          "The tests stopped after 3 seconds. Look for a loop that never ends.",
        results: [],
      });
    }, 3000);
    worker.onmessage = (event: MessageEvent<unknown>) => {
      clearTimeout(timer);
      worker.terminate();
      const data = event.data;
      if (
        data &&
        typeof data === "object" &&
        !Array.isArray(data) &&
        "results" in data &&
        Array.isArray((data as { results: unknown }).results)
      ) {
        resolve(data as CheckRun);
        return;
      }
      resolve({ compileError: "The test runner returned an unexpected reply.", results: [] });
    };
    worker.onerror = (event) => {
      clearTimeout(timer);
      worker.terminate();
      resolve({ compileError: event.message || "The test runner failed.", results: [] });
    };
    worker.postMessage(input);
  });
}
