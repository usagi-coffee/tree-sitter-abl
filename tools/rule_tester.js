import { isAbsolute, resolve } from "node:path";

export class RuleTester {
  static it = (_name, run) => run();

  run(name, rule, { valid, invalid }) {
    for (const fixture of [...valid, ...invalid]) {
      const {
        filename = "input.js",
        cwd = isAbsolute(filename) ? process.cwd() : import.meta.dir,
        code = fixture,
        errors = [],
      } = fixture;
      RuleTester.it(fixture.name, () => {
        RuleTester.check({
          name,
          rule,
          code,
          cwd,
          filename: resolve(cwd, filename),
          errors,
          title: fixture.name,
        });
      });
    }
  }
}
