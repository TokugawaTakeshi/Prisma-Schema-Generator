/* ━━━ < Imports ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */
/* ┅┅┅ Data ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import ProductPrismaModelSpecification from "./PrismaModelsSpecification/ProductPrismaModelSpecification";
import ProductCategoryPrismaModelSpecification from "./PrismaModelsSpecification/ProductCategoryPrismaModelSpecification";
import UserPrismaModelSpecification from "./PrismaModelsSpecification/UserPrismaModelSpecification";

/* ┅┅┅ Utils ┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅┅ */
import PrismaSchemaGenerator from "../../../Source/PrismaSchemaGenerator";
import { Logger } from "@yamato-daiwa/es-extensions";
import { ConsoleApplicationLogger } from "@yamato-daiwa/es-extensions-nodejs";
import DBML_Generator from "./DBML_Generator";
/* ━━━ Imports > ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */


Logger.setImplementation(ConsoleApplicationLogger);


PrismaSchemaGenerator.generate({

  prisma: {
    API_Type: PrismaSchemaGenerator.Configuration.Prisma.API_Types.obvious,
    datasource: {
      provider: PrismaSchemaGenerator.SupportedDatasourceProviders.MySQL
    },
    assetsGenerators: [
      { provider: PrismaSchemaGenerator.StandardAssetsGenerators.prismaClientJS },
      {
        provider: "prisma-dbml-generator",
        name: "dbml",
        codeGenerator:
          new DBML_Generator({
            output: "../dbml",
            outputName: "sample.dbml"
          })
      }
    ]
  },

  output: {
    directoryPathRelativeToCurrentWorkingDirectory: "Tests/Manual/Minimal/_Generated"
  },

  modelsSpecification: [
    ProductPrismaModelSpecification,
    ProductCategoryPrismaModelSpecification,
    UserPrismaModelSpecification
  ]

});
