import { GeneratorPrismaBlockCodeGenerator } from "./../../../Source/index";


class DBML_Generator extends GeneratorPrismaBlockCodeGenerator<DBML_Generator.SpecificOptions> {

  public constructor(specificOptions: DBML_Generator.SpecificOptions) {
    super(specificOptions);
  }

}


namespace DBML_Generator {

  /** @see https://www.npmjs.com/package/prisma-dbml-generator */
  export type SpecificOptions =
      Readonly<{
        projectDatabaseType?: string;
        projectName?: string;
        projectNote?: string;
        projectNotePath?: string;
        output?: string;
        outputName?: string;
        manyToMany?: boolean;
        mapToDbSchema?: boolean;
        includeRelationFields?: boolean;
      }>;

}


export default DBML_Generator;
